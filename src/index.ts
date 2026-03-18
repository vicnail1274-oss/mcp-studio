#!/usr/bin/env node

import { Command, ux } from '@oclif/core';
import { CliUx } from '@oclif/core/ux';

export class MainCommand extends Command {
  static description = 'MCP Studio - Scaffold and manage MCP Servers';

  static examples = [
    '$ mcp-studio create my-server',
    '$ mcp-studio test --url http://localhost:3000',
  ];

  async run(): Promise<void> {
    this.log('MCP Studio v1.0.0');
    this.log('Usage: mcp-studio <command>');
    this.log('');
    CliUx.ux.table([
      { name: 'create', description: 'Scaffold a new MCP Server project' },
      { name: 'test', description: 'Test an MCP Server connection' },
    ], {
      name: { header: 'Command' },
      description: { header: 'Description' },
    });
  }
}

export { CreateCommand } from './commands/create.js';
export { TestCommand } from './commands/test.js';
