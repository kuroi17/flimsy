FROM node:20-alpine

WORKDIR /app

RUN npm install -g flimsy-dev@0.6.1

# Run Flimsy MCP stdio server for Glama introspection & runtime
CMD ["flimsy-dev", "mcp", "--root", "/app"]
