#!/usr/bin/env node

/**
 * MCP Studio - Create Command
 * 
 * Generates a complete MCP Server project from template.
 * 
 * Usage:
 *   npx mcp-studio create --name my-server
 */

import * as fs from 'fs';
import * as path from 'path';

const TEMPLATES = {
  default: {
    name: 'Default MCP Server',
    description: 'A basic MCP server with tools, resources, and prompts',
    files: {
      'package.json': `{
  "name": "<%= serverName %>",
  "version": "1.0.0",
  "description": "<%= description %>",
  "main": "dist/index.js",
  "type": "module",
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsc && node dist/index.js"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^22.0.0"
  }
}`,
      'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true
  },
  "include": ["src/**/*"]
}`,
      'src/index.ts': `import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ListPromptsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

// Server capabilities
const server = new Server(
  {
    name: '<%= serverName %>',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
      prompts: {},
    },
  }
);

// --- Tools ---
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'example_tool',
        description: 'An example tool that returns a greeting',
        inputSchema: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Name to greet' },
          },
          required: ['name'],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
  if (params.name === 'example_tool') {
    const name = params.arguments?.name || 'World';
    return {
      content: [
        {
          type: 'text',
          text: \`Hello, \${name}! This is your MCP server in action.\`,
        },
      ],
    };
  }
  throw new Error(\`Unknown tool: \${params.name}\`);
});

// --- Resources ---
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: 'welcome://message',
        name: 'Welcome Message',
        description: 'A welcome message from the server',
        mimeType: 'text/plain',
      },
    ],
  };
});

// --- Prompts ---
server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return {
    prompts: [
      {
        name: 'greet',
        description: 'Generate a greeting',
        arguments: [
          { name: 'name', description: 'Name to greet', required: true },
        ],
      },
    ],
  };
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('<%= serverName %> MCP Server started on stdio');
}

main().catch(console.error);
`,
    },
  },
};

function renderTemplate(template: string, data: Record<string, string>): string {
  return template.replace(/<%= (\w+) %>/g, (_, key) => data[key] || '');
}

function generateProject(serverName: string, templateName = 'default') {
  const targetDir = path.join(process.cwd(), serverName);
  const tmpl = TEMPLATES[templateName as keyof typeof TEMPLATES];

  if (!tmpl) {
    console.error(`Error: Unknown template "${templateName}"`);
    console.error(`Available templates: ${Object.keys(TEMPLATES).join(', ')}`);
    process.exit(1);
  }

  if (fs.existsSync(targetDir)) {
    console.error(`Error: Directory "${serverName}" already exists.`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'src'), { recursive: true });

  const data = { serverName, description: tmpl.description };

  for (const [filePath, content] of Object.entries(tmpl.files)) {
    const fullPath = path.join(targetDir, filePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    const rendered = renderTemplate(content, data);
    fs.writeFileSync(fullPath, rendered);
  }

  console.log(\`✅ Generated MCP Server: \${serverName}\`);
  console.log(\`📁 Location: \${targetDir}\`);
  console.log('');
  console.log('Next steps:');
  console.log(\`  cd \${serverName}\`);
  console.log('  npm install');
  console.log('  npm run build');
  console.log('  npm start');
}

// CLI entry point
const args = process.argv.slice(2);
const nameIndex = args.indexOf('--name');
if (nameIndex !== -1 && args[nameIndex + 1]) {
  generateProject(args[nameIndex + 1]);
} else {
  console.log('Usage: npx mcp-studio create --name <server-name>');
  console.log('Example: npx mcp-studio create --name my-mcp-server');
  process.exit(1);
}
