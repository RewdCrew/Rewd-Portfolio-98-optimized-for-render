// Skip migrations in production - use db:push approach instead
console.log('Skipping migrations - using automatic table creation');
console.log('Tables will be created automatically when needed');

// Exit successfully without doing anything
process.exit(0);