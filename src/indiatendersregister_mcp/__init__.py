"""Starter helper for the hosted India Tenders Register MCP server."""

MCP_URL = "https://indiatendersregister.com/mcp"
DOCS = "https://indiatendersregister.com/api"


def main() -> None:
    print("India Tenders Register is a hosted MCP server.")
    print("Add this URL in Claude, ChatGPT, Cursor or any Streamable HTTP client:")
    print(MCP_URL)
    print("Docs:", DOCS)


if __name__ == "__main__":
    main()
