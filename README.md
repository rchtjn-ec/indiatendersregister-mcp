# India Tenders Register MCP

Official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

- MCP URL: `https://indiatendersregister.com/mcp`
- Transport: Streamable HTTP
- Auth: OAuth 2.1. Rs 50 free credit, then Rs 0.50 per successful call.
- Docs: https://indiatendersregister.com/api
- Guide: https://indiatendersregister.com/llms.txt
- OpenAPI / API: https://indiatendersregister.com/api/v1/openapi.json
- Live version: 1.3.0

## Connect

```json
{
  "mcpServers": {
    "indiatendersregister": {
      "url": "https://indiatendersregister.com/mcp"
    }
  }
}
```

Claude Code:

```bash
claude mcp add --transport http indiatendersregister https://indiatendersregister.com/mcp
```

## What it does

MCP for Indian public tenders: 2.05 lakh live, 32.65 lakh in all, with documents, bidder checklists, awards and winners. v1.3.0.

This repository is a listing and starter wrapper. The server itself runs at the URL above.

## Registry

Official MCP Registry name: `com.indiatendersregister/mcp`
