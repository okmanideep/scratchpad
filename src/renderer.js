import { WebC } from "@11ty/webc"
import conf from './conf.js'

const config = await conf.get()
const websocketPort = config['websocket_port']

const indexContents = `<!doctype html>
<html>
  <head>
    <title>Scratchpad</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="icon" type="image/x-icon" href="/favicon.png">
    <style webc:keep @raw="css"></style>
  </head>
  <body>
    <template webc:nokeep @raw="html">
      <!-- HTML will be here -->
    </template>
	<script webc:keep>
		window.WEBSOCKET_PORT = ${websocketPort}
	</script>
    <script webc:keep @raw="js">
    </script>
	<script webc:keep src="./live-reload.js">
	</script>
  </body>
</html>
`

let indexC = new WebC()
indexC.setContent(indexContents)

async function render(path) {
	const pageC = new WebC()
	pageC.setInputPath(path)

	const {html, css, js} = await pageC.compile()

	const {html: finalHtml} = await indexC.compile({
		data: {
			html, css, js
		}
	})
	return finalHtml
}

export default {
	render: render
}
