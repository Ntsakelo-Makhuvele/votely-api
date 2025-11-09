import { DataSource, DataSourceOptions } from 'typeorm';

// IMPORTANT: This path might need to be adjusted based on where your entities are
const entityPath = 'src/**/*.entity{.ts,.js}'; 
const migrationPath = 'src/migration/*.ts'; // Assumes you created the src/migration folder

// Ensure DATABASE_URL is set in your environment (e.g., in a .env file or directly)
// TypeORM is designed to use the URL format for connection when provided.
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is not set. Cannot initialize TypeORM DataSource.");
}

// Define your configuration options
const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    url: databaseUrl, // Use the single DATABASE_URL string

    // Crucial settings for CLI:
    synchronize: false, // Always false when using migrations
    entities: [entityPath],
    migrations: [migrationPath], 
    
    // Required for secure connections to Neon in production/deployed environments:
    ssl: {
        rejectUnauthorized: false, // Allows connection without validating the CA for some hosting environments
    },
    
    // For TypeScript projects, logging can be helpful
    logging: true,
};

// Create and export the DataSource instance
const AppDataSource = new DataSource(dataSourceOptions);

export default AppDataSource;