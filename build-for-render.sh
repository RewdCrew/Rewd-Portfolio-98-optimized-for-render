#!/bin/bash
set -e

echo "Building application for Render..."

# Build frontend and backend
npm run build

# Run database migrations
echo "Running database migrations..."
node dist/migrate.js

echo "Build complete!"