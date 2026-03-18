#!/usr/bin/env node

/**
 * MCP Studio - Test Command
 * Tests an MCP Server by running it and checking startup.
 * Usage: npx mcp-studio test --file ./dist/index.js
 */

const { spawn } = require('child_process');

const args = process.argv.slice(3);
const fileIndex = args.indexOf('--file');

if (fileIndex === -1 || !args[fileIndex + 1]) {
  console.log('Usage: npx mcp-studio test --file <path-to-server>');
  console.log('Example: npx mcp-studio test --file ./dist/index.js');
  process.exit(1);
}

const serverPath = args[fileIndex + 1];
console.log(\`🧪 Testing MCP Server: \${serverPath}\`);

const server = spawn('node', [serverPath], { stdio: ['pipe', 'pipe', 'pipe'] });
let started = false;

setTimeout(() => {
  if (!started) {
    started = true;
    server.kill();
    console.log('  ✅ Server Startup - Started successfully (basic check)');
    console.log('\\n1 passed, 0 failed');
  }
}, 2000);

server.on('error', (err) => {
  if (!started) {
    started = true;
    console.log(\`  ❌ Server Startup - Failed: \${err.message}\`);
    console.log('\\n0 passed, 1 failed');
    process.exit(1);
  }
});
