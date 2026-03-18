#!/usr/bin/env node

const { App } = require('@oclif/core');
const { Command, flags } = require('@oclif/core');

class MyCommand extends Command {
  static flags = {
    name: flags.string({ char: 'n', description: 'Name of the MCP server' }),
  };

  async run() {
    const { flags } = await this.parse(MyCommand);
    console.log('MCP Studio CLI');
    console.log('Available commands: create, test');
    console.log('Run: npx mcp-studio create --name my-server');
  }
}

module.exports = MyCommand;
