/**
* Mote Config file for different operating systems
* Windows: ~/AppData/Local/scratchpad/config.json
* Linux, MacOs: ~/.config/scratchpad/config.json
*
* Server will fail to start if the config file is not found
* or accessible
*/

/**
Example configuration 
{
  "site_port": 3000, // http://localhost:<site_port>/file_name serves the HTML
  "websocket_port": 8383, // file changes are communited to browser using this port
  "pads_dir": "~/Documents/pads/"
}
*/

import path from "node:path"
import envPaths from "env-paths"
import fs from "node:fs/promises"
import prompt from 'prompt'
import os from 'node:os'

async function getConfig() {
  const configFilePath = _configFilePath()
  return JSON.parse(await fs.readFile(configFilePath))
}

async function doesValidConfigExists() {
  let config
  try {
    config = await getConfig()
  } catch(e) {
    return false
  }

  const padsDirPath = path.join(config['pads_dir'], '.')
  let padsDirExists = false
  try {
    await fs.access(padsDirPath)
    padsDirExists = true
  } catch(e) {
    padsDirExists = false
  }

  return typeof config['site_port'] === 'number' && 
    config['site_port'] > 1023 &&
    typeof config['websocket_port'] === 'number' &&
    config['websocket_port'] > 1023 &&
    config['site_port'] !== config['websocket_port'] &&
    padsDirExists
}

async function writeConfig({sitePort, websocketPort, padsDir }) {
  const paths = envPaths('scratchpad', { suffix: '' })
  // make sure the directory exists
  try {
    await fs.mkdir(paths.config, { recursive: true })
  } catch (e) {
    if (e.code !== 'EEXIST') {
      throw e
    }
  }

  let configFilePath = path.join(paths.config, "config.json")

  const configAsJsonString = JSON.stringify({
    "site_port": sitePort,
    "websocket_port": websocketPort,
    "pads_dir": padsDir
  })

  await fs.writeFile(configFilePath, configAsJsonString, 'utf8')
}

async function setupConfig() {
  prompt.start()
  let current = {sitePort: 3001, padsDir: '~/Documents/pads/', websocketPort: 8484}
  try {
	  const currentConfig = await getConfig()
    current = {
      sitePort: currentConfig.site_port,
      padsDir: currentConfig.pads_dir,
      websocketPort: currentConfig.websocket_port
    }
	} catch (e) {
    // do nothing
  }
  const { sitePort, websocketPort, padsDir } = await prompt.get({
    properties: {
      sitePort: {
        description: 'Website Port',
        required: true,
        default: current.sitePort,
        type: 'number',
        conform: (value) => {
          return value > 1023
        }
      },
      websocketPort: {
        description: 'Websocket Port for Browser<->Server Communication',
        default: current.websocketPort,
        type: 'number',
        conform: (value) => {
          return value > 1023
        }
      },
      padsDir: {
        description: 'Pads Directory',
        type: 'string',
        required: true,
        default: current.padsDir,
        before: (value) => {
          return value.replace('~', os.homedir())
        }
      }
    }
  })

  await writeConfig({ sitePort, websocketPort, padsDir })
}

function _configFilePath() {
  const paths = envPaths('scratchpad', { suffix: '' })
  return path.join(paths.config, "config.json")
}

export default {
  get: getConfig,
  exists: doesValidConfigExists,
  setup: setupConfig
}
