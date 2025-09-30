#! /usr/bin/env node
const { program } = require('commander');
const myHelp = require('../lib/core/myHelp');
myHelp(program);
const myCommander = require('../lib/core/myCommander');
// console.log(process.argv[2]);
program.version('1.0.0')

myCommander(program);
program.parse(process.argv);
