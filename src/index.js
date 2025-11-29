import express from 'express'
import renderer from './renderer.js'
import conf from './conf.js'
import { WebSocketServer } from 'ws'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
const __dirname = path.dirname(__filename); // get the name of the directory

const config = await conf.get()
const PADS_DIR = config['pads_dir']
const SITE_PORT = config['site_port']
const WEBSOCKET_PORT = config['websocket_port']

const app = express()

app.use(express.static(path.join(__dirname, 'static')))

app.get('/status', async function(_, res) {
	res.sendStatus(200)
})

app.get('/p/:path', async function(req, res) {
	const filePath = req.params['path']
	if (!fs.existsSync(filePath)) {
		res.status(404).send(`<h1>${filePath} not found</h1>`)
	} else {
		res.send(await renderer.render(filePath))
	}
})

const webcFilePath = (filename) => {
	// add extension if not already present
	const fileNameWithExt = filename.endsWith('.webc') ? filename : filename + '.webc'
	return path.join(PADS_DIR, fileNameWithExt)
}

app.get('/:name', async function(req, res) {
	const name = req.params['name']
	const path = webcFilePath(name)
	if (!fs.existsSync(path)) {
		res.status(404).send(`<h1>${name} not found</h1>`)
	} else {
		res.send(await renderer.render(path))
	}
})

app.listen(SITE_PORT, () => {
	console.log(`Ready to serve your scratchpad at port:${SITE_PORT}`)
})

const wss = new WebSocketServer({ port: WEBSOCKET_PORT })
wss.on('connection', (ws, req) => {
	let file

	if (req.url.startsWith('/p/')) {
		file = decodeURIComponent(req.url.substring(3))
	} else {
		const filename = req.url.substring(1)
		file = webcFilePath(filename)
	}

	if (!fs.existsSync(file)) {
		ws.send(JSON.stringify({ type: 'error', data: { message: `Couldn't find ${file}` } }))
		return
	}

	fs.watchFile(file, { persistent: true, interval: 300 }, async () => {
		try {
			ws.send(JSON.stringify({ type: 'update' }))
		} catch (e) {
			console.error(`Error watching file: ${file}`, e)
		}
	})

	ws.onclose = () => {
		fs.unwatchFile(file)
	}
})
