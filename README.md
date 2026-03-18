# MCP Studio

**Build MCP Servers in seconds, not hours.**

CLI tool to scaffold, test, and manage MCP (Model Context Protocol) Servers.

## Quick Start

```bash
npx mcp-studio create --name my-server
cd my-server
npm install
npm start
```

That's it. Your MCP Server is ready.

## Commands

### create

Generate a new MCP Server project from template.

```bash
npx mcp-studio create --name <server-name>
```

Example:
```bash
npx mcp-studio create --name github-mcp
cd github-mcp
npm install
npm run build
npm start  # starts on stdio
```

### test

Test an existing MCP Server binary.

```bash
npx mcp-studio test --file ./dist/index.js
```

## What is MCP?

MCP (Model Context Protocol) is an open protocol that enables LLM applications to connect with external data sources and tools. Learn more at [modelcontextprotocol.io](https://modelcontextprotocol.io).

## Templates

Currently ships with 1 template:
- **default** — Basic MCP Server with tools, resources, and prompts

More templates coming soon.

## For Developers

```bash
git clone https://github.com/YOUR_USER/mcp-studio.git
cd mcp-studio
npm install
npm test
```

## License

MIT
