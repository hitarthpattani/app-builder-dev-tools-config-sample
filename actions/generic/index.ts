/*
 * <license header>
 */

/**
 * This is a sample action showcasing how to access an external API
 *
 * Note:
 * You might want to disable authentication and authorization checks against Adobe Identity Management System for a generic action. In that case:
 *   - Remove the require-adobe-auth annotation for this action in the manifest.yml of your application
 *   - Remove the Authorization header from the array passed in checkMissingRequestInputs
 *   - The two steps above imply that every client knowing the URL to this deployed action will be able to invoke it without any authentication and authorization checks against Adobe Identity Management System
 *   - Make sure to validate these changes against your security requirements before deploying the action
 */

const { Core } = require('@adobe/aio-sdk');
const { errorResponse, stringParameters, checkMissingRequestInputs } = require('../utils');
const { Sample } = require('../../lib/sample');
import type { ActionParams, ActionResponse, ActionErrorResponse } from '../types';

// main function that will be executed by Adobe I/O Runtime
async function main(params: ActionParams): Promise<ActionResponse | ActionErrorResponse> {
  // create a Logger
  const logger: any = Core.Logger('main', { level: (params.LOG_LEVEL as string) || 'info' });

  try {
    // 'info' is the default level if not set
    logger.info('Calling the main action');

    // log parameters, only if params.LOG_LEVEL === 'debug'
    logger.debug(stringParameters(params));

    // check for missing request input parameters and headers
    const requiredParams: string[] = [
      /* add required params */
    ];
    const requiredHeaders: string[] = ['authorization'];
    const errorMessage: string | null = checkMissingRequestInputs(
      params,
      requiredParams,
      requiredHeaders
    );
    if (errorMessage) {
      // return and log client errors
      return errorResponse(400, errorMessage, logger);
    }

    // Extract name parameter with proper validation and defaults
    const name: string = (params.name as string)?.trim() || 'Guest';

    // Create Sample instance with proper error handling
    const sample: typeof Sample = new Sample(name);

    const response: ActionResponse = {
      statusCode: 200,
      body: {
        message: sample.sayHello(),
      },
    };

    // log the response status code
    logger.info(`${response.statusCode}: successful request`);
    return response;
  } catch (error) {
    // Handle Sample validation errors as client errors (400)
    if (error instanceof Error && error.message.includes('Name must be')) {
      logger.warn(`Sample validation error: ${error.message}`);
      return errorResponse(400, `Invalid input: ${error.message}`, logger);
    }

    // Handle unexpected errors as server errors (500)
    logger.error('Unexpected error in generic action:', error);
    return errorResponse(500, 'Internal server error', logger);
  }
}

export { main };
