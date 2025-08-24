/**
 * Pre-app-build hook for Adobe App Builder
 *
 * This hook runs before `aio app build` to ensure TypeScript actions
 * are compiled to JavaScript in the dist/actions directory.
 *
 * Purpose:
 * - Clean existing dist/actions directory
 * - Compile TypeScript actions to JavaScript
 * - Ensure fresh build artifacts for deployment
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { Core } = require('@adobe/aio-sdk');

// Load environment variables from .env file
require('dotenv').config();

module.exports = () => {
  // Load AIO_runtime_namespace environment variable
  const aioNamespace = process.env.AIO_runtime_namespace;

  // create a Logger with namespace-build-hook
  const logger = Core.Logger(`${aioNamespace}-build-hook`, { level: 'debug' });

  try {
    logger.info('🧹 Pre-app-build: Cleaning and rebuilding TypeScript actions...');

    // Get the project root directory
    const projectRoot = process.cwd();
    const packageJsonPath = path.join(projectRoot, 'package.json');

    // Verify we're in the right directory
    if (!fs.existsSync(packageJsonPath)) {
      throw new Error("package.json not found. Make sure you're in the project root directory.");
    }

    // Check if build:actions script exists
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    if (!packageJson.scripts || !packageJson.scripts['build:actions']) {
      throw new Error(
        'build:actions script not found in package.json. Please ensure TypeScript is configured.'
      );
    }

    logger.info('📦 Running npm run build:all...');

    // Execute the build command synchronously
    execSync('npm run build:all', {
      cwd: projectRoot,
      stdio: 'inherit', // This will show the build output
      encoding: 'utf8',
    });

    // Verify the build was successful
    const buildLibPath = path.join(projectRoot, 'build', 'lib');
    const buildActionsPath = path.join(projectRoot, 'build', 'actions');

    if (!fs.existsSync(buildLibPath)) {
      throw new Error('Build failed: build/lib directory was not created.');
    }

    if (!fs.existsSync(buildActionsPath)) {
      throw new Error('Build failed: build/actions directory was not created.');
    }

    // Check if any JavaScript files were generated (flexible verification)
    const libJsFiles = fs
      .readdirSync(buildLibPath, { recursive: true })
      .filter(file => file.endsWith('.js'));
    const actionJsFiles = fs
      .readdirSync(buildActionsPath, { recursive: true })
      .filter(file => file.endsWith('.js'));

    if (libJsFiles.length === 0) {
      throw new Error('Build verification failed: No JavaScript files found in build/lib.');
    }

    if (actionJsFiles.length === 0) {
      throw new Error('Build verification failed: No JavaScript files found in build/actions.');
    }

    const totalJsFiles = libJsFiles.length + actionJsFiles.length;
    logger.info(
      `✅ Pre-app-build: TypeScript libraries and actions successfully compiled! (${totalJsFiles} JS files generated)`
    );
    logger.info('📁 Libraries available in build/lib/');
    logger.info('📁 Actions available in build/actions/');
  } catch (error) {
    logger.error('❌ Pre-app-build hook failed:', error.message);

    // Log helpful debugging information
    logger.error('🔍 Debug info:');
    logger.error(`   Working directory: ${process.cwd()}`);
    logger.error(`   Node version: ${process.version}`);

    // Exit with error code to prevent deployment with stale/missing actions
    process.exit(1);
  }
};
