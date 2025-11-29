import conf from './conf.js'
import path from 'node:path'
import open from 'open'
import start from './start.js'

async function openFile(relativePath) {
  const config = await conf.get()

  await start({disableLogging: true})

  const fullPath = path.resolve(relativePath)

  let webPagePath
  if (isRunningInPadsDir(config)) {
    webPagePath = `/${path.parse(fullPath).name}`
  } else {
    webPagePath = `/p/${encodeURIComponent(fullPath)}`
  }

  await open(`http://localhost:${config['site_port']}${webPagePath}`)
}

function isRunningInPadsDir(config) {
  return path.relative(process.cwd(), config['pads_dir']) === ''
}

export default openFile
