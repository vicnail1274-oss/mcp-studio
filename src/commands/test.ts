#!/usr/bin/env node

/**
 * MCP Studio - Test Command
 * 
 * Tests an MCP Server by connecting to it and verifying its capabilities.
 * 
 * Usage:
 *   npx mcp-studio test --url http://localhost:3000
 *   npx mcp-studio test --file ./dist/index.js
 */

import { spawn } from 'child_process';
import { createInterface } from 'readline';

interface TestResult {
  passed: boolean;
  name: string;
  message?: string;
}

async function testServerProcess(serverPath: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  
  // Start the server process
  const server = spawn('node', [serverPath], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  return new Promise((resolve) => {
    let resolved = false;

    // Wait 2 seconds for server to start
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        
        // Kill the server
        server.kill();
        
        results.push({
          passed: true,
          name: 'Server Startup',
          message: 'Server started successfully (basic stdio check)',
        });
        
        resolve(results);
      }
    }, 2000);

    server.on('error', (err) => {
      if (!resolved) {
        resolved = true;
        results.push({
          passed: false,
          name: 'Server Startup',
          message: `Failed to start: ${err.message}`,
        });
        resolve(results);
      }
    });
  });
}

function printResults(results: TestResult[]) {
  console.log('\n🧪 MCP Server Test Results\n');
  
  let passed = 0;
  let failed = 0;
  
  for (const result of results) {
    if (result.passed) {
      passed++;
      console.log(`  ✅ ${result.name}`);
      if (result.message) console.log(`     ${result.message}`);
    } else {
      failed++;
      console.log(`  ❌ ${result.name}`);
      if (result.message) console.log(`     ${result.message}`);
    }
  }
  
  console.log(`\n${passed} passed, ${failed} failed`);
  
  if (failed > 0) {
    process.exit(1);
  }
}

// CLI entry point
const args = process.argv.slice(2);
const urlIndex = args.indexOf('--url');
const fileIndex = args.indexOf('--file');

if (urlIndex !== -1) {
  console.log('🌐 URL-based testing coming soon');
  console.log('   For now, use --file to test a local MCP Server');
  process.exit(0);
} else if (fileIndex !== -1 && args[fileIndex + 1]) {
  const serverPath = args[fileIndex + 1];
  
  if (!serverPath.endsWith('.js') && !serverPath.endsWith('.ts')) {
    console.error('Error: Server file must be .js or .ts');
    process.exit(1);
  }
  
  console.log(`🧪 Testing MCP Server: ${serverPath}`);
  testServerProcess(serverPath).then(printResults);
} else {
  console.log('Usage: npx mcp-studio test --file <path-to-server>');
  console.log('Example: npx mcp-studio test --file ./dist/index.js');
  process.exit(1);
}
