#! /usr/bin/env node

import { program } from 'commander'
import start from './start.js'
import open from './open.js'
import conf from './conf.js'
import { kill } from 'node:process'
import findProcessModule from 'find-process'

const findProcess = typeof findProcessModule === 'function'
  ? findProcessModule
  : findProcessModule.default

async function stop() {
  const processes = await findProcess('name', 'scratchpad-server')
  for (process of processes) {
    kill(process.pid)
    console.log('Scratchpad Stopped 🔴')
  }
}

async function restart() {
  await stop()
  await start()
}

async function config() {
  await conf.setup();
}

program
  .command('start')
  .description('Start the mote server if it\'s not already started')
  .action(start)

program
  .command('stop')
  .description('Stop the mote server if it is running')
  .action(stop)

program
  .command('restart')
  .description('Restart the mote server')
  .action(restart)

program
  .command('open')
  .description('Open a web component in browser')
  .argument('<path>', 'path of the webc file')
  .action(open)

program
  .command('config')
  .description('Setup the config file')
  .action(config)

program.parse()
