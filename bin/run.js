#!/usr/bin/env node

/**
 * MCP Studio CLI
 * Entry point: npx mcp-studio <command>
 */

const fs = require('fs');
const path = require('path');

const commands = {
  create: path.join(__dirname, '..', 'src', 'commands', 'create.js'),
  test: path.join(__dirname, '..', 'src', 'commands', 'test.js'),
};

const command = process.argv[2];

if (!command || !commands[command]) {
  console.log('MCP Studio CLI — Build MCP Servers in seconds');
  console.log('');
  console.log('Usage: npx mcp-studio <command> [options]');
  console.log('');
  console.log('Commands:');
  console.log('  create   Generate a new MCP Server project');
  console.log('  test     Test an existing MCP Server');
  console.log('');
  console.log('Examples:');
  console.log('  npx mcp-studio create --name my-server');
  console.log('  npx mcp-studio test --file ./dist/index.js');
  process.exit(0);
}

if (!fs.existsSync(commands[command])) {
  console.error(`Error: Command file not found: ${commands[command]}`);
  process.exit(1);
}

const child = require('child_process').spawn(
  process.execPath,
  [commands[command], ...process.argv.slice(3)],
  { stdio: 'inherit' }
);

child.on('exit', (code) => process.exit(code || 0));
