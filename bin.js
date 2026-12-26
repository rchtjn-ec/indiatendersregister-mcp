#!/usr/bin/env node
const url = "https://indiatendersregister.com/mcp";
if (process.argv.includes("--url") || process.argv.includes("-u")) {
  process.stdout.write(url + "\n");
  process.exit(0);
}
process.stdout.write(
  `India Tenders Register is a hosted MCP server.\n` +
  `Add this URL in Claude, ChatGPT, Cursor or any Streamable HTTP client:\n` +
  url + "\n" +
  `Docs: https://indiatendersregister.com/api\n`
);
