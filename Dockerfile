FROM node:20-slim

WORKDIR /app

RUN npm install -g flimsy-dev@0.7.0

# Run Flimsy MCP stdio server for Glama introspection & runtime
CMD ["flimsy-dev", "mcp"]
