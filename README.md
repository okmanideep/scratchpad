# Scratchpad

Quickly author, preview, and iterate on a Web UI using single file components.

We use [11ty/webc](https://github.com/11ty/webc) as our single file webcomponent format.

## Usage

### Installation
* `npm i` (install all dependencies)
* `npm i -g` (install the cli globally)

### Starting Scratchpad
`pad start`

> **Note**: Interactively configures scratchpad the first time

#### Configuration
```json
{
  "site_port": 3000,
  "websocket_port": 8383,
  "motes_dir": "/Users/okmanideep/Dropbox/notes"
}
```
Windows: `~/AppData/Local/mote/config.json`  
Linux: `~/.config/mote/config.json`  
MacOs: `~/Library/Preferences/mote/config.json`

### Opening a component
`pad open path/to/file.webc`

> Launches (or auto-starts) the server and opens the component in your browser.

### Stopping / restarting
`pad stop`
`pad restart`

## URL Schema
Files in `pads_dir` -> `http://localhost:${site_port}/filename`  
Other files -> `http://localhost:${site_port}/p/full%2Fpath%2Fto%2Ffile.md`
