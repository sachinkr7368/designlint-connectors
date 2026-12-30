# DesignLint connectors

Check React UI against project design tokens from your coding agent. This repository contains the local launcher and agent instructions. The scanner requires the DesignLint Solo or Team toolkit and Node.js 22.13 or newer.

## Setup

1. Sign in at https://designlint.in and open Dashboard → Setup. Install the toolkit in the default location and enter your workspace key in the hidden terminal prompt. Keep keys out of chat, repository files and MCP settings.
2. Choose one trusted project directory. For Claude Code, run the following inside the project.

```sh
claude plugin marketplace add sachinkr7368/designlint-connectors
claude plugin install designlint@designlint-tools
```

For desktop clients supporting MCP bundles, install the release .mcpb file and choose the project folder. For other local MCP clients, clone this repository and configure the server using absolute paths.

```json
{"mcpServers":{"designlint":{"command":"node","args":["/absolute/path/to/designlint-connectors/plugins/designlint/connector.cjs"],"env":{"DESIGNLINT_ROOT":"/absolute/path/to/project"}}}}
```

3. Restart the client. Ask it to read your tokens and scan a changed React file. Example prompt — “Use DesignLint on src/Cart.tsx. Explain each finding and show me which fixes preserve the current appearance.”

## Data and access

The launcher runs the installed toolkit locally. Each tool call checks your subscription with DesignLint over HTTPS. The scanner reads project files locally. The MCP host and its model can receive paths, tokens, matched values, suggestions and code fragments. Review your host’s privacy settings before using private work. The connector does not clone repositories, edit files or upload reports. To disconnect, disable the server and revoke the key in Dashboard → API keys.

Use the command-line toolkit separately to scan a repository or upload a report. Unsupported languages are outside the scope of the React rules. Always review suggested changes.
