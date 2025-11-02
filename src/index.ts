import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Main application entry point
 */
async function main(): Promise<void> {
  console.log('Welcome to Daniel - Blackbox AI Projects!');
  console.log('Environment:', process.env.NODE_ENV || 'development');

  // Your application logic goes here
}

// Run the application
main().catch((error) => {
  console.error('Application error:', error);
  process.exit(1);
});

export { main };
