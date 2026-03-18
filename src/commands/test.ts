import { Command, CliUx } from '@oclif/core';

export class TestCommand extends Command {
  static description = 'Test an MCP Server connection';

  static flags = {
    url: CliUx.ux.flags.string({
      description: 'MCP Server URL to test',
      required: false,
    }),
  };

  async run(): Promise<void> {
    const { flags } = await this.parse(TestCommand);

    if (!flags.url) {
      this.log('MCP Studio - Online Test Page');
      this.log('==============================');
      this.log('');
      this.log('🌐  Visit https://mcp.studio/test to test your MCP Server');
      this.log('');
      this.log('You can also test locally:');
      this.log('  mcp-studio test --url http://localhost:3000');
      return;
    }

    this.log(`Testing MCP Server at: ${flags.url}`);
    CliUx.ux.warn('Server testing via CLI coming soon. Use the web interface.');
    this.log('');
    this.log('For now, visit: https://mcp.studio/test');
  }
}
