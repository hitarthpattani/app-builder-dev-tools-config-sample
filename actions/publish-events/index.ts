/*
 * <license header>
 */

/**
 * This is a sample action showcasing how to create a cloud event and publish to I/O Events
 *
 * Note:
 * You might want to disable authentication and authorization checks against Adobe Identity Management System for a generic action. In that case:
 *   - Remove the require-adobe-auth annotation for this action in the manifest.yml of your application
 *   - Remove the Authorization header from the array passed in checkMissingRequestInputs
 *   - The two steps above imply that every client knowing the URL to this deployed action will be able to invoke it without any authentication and authorization checks against Adobe Identity Management System
 *   - Make sure to validate these changes against your security requirements before deploying the action
 */

const { Core, Events } = require('@adobe/aio-sdk');
const { v4: uuidv4 } = require('uuid');
const { CloudEvent } = require('cloudevents');
const {
  errorResponse,
  getBearerToken,
  stringParameters,
  checkMissingRequestInputs,
} = require('../utils');
import type { ActionParams, ActionResponse, ActionHeaders, ActionErrorResponse } from '../types';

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
    const requiredParams: string[] = ['apiKey', 'providerId', 'eventCode', 'payload'];
    const requiredHeaders: string[] = ['authorization', 'x-gw-ims-org-id'];
    const errorMessage: string | undefined = checkMissingRequestInputs(
      params,
      requiredParams,
      requiredHeaders
    );
    if (errorMessage) {
      // return and log client errors
      return errorResponse(400, errorMessage, logger);
    }

    // extract the user Bearer token from the Authorization header
    const token: string | undefined = getBearerToken(params);

    // initialize the client
    const orgId: string = (params.__ow_headers as ActionHeaders)['x-gw-ims-org-id']!;
    const eventsClient: any = await Events.init(orgId, params.apiKey, token);

    // Create cloud event for the given payload
    const cloudEvent: any = createCloudEvent(
      params.providerId as string,
      params.eventCode as string,
      params.payload as Record<string, any>
    );

    // Publish to I/O Events
    const published: any = await eventsClient.publishEvent(cloudEvent);
    let statusCode: number = 200;
    if (published === 'OK') {
      logger.info('Published successfully to I/O Events');
    } else if (published === undefined) {
      logger.info('Published to I/O Events but there were not interested registrations');
      statusCode = 204;
    }
    const response: ActionResponse = {
      statusCode,
      body: { statusCode },
    };

    // log the response status code
    logger.info(`${response.statusCode}: successful request`);
    return response;
  } catch (error) {
    // log any server errors
    logger.error(error);
    // return with 500
    return errorResponse(500, 'server error', logger);
  }
}

function createCloudEvent(
  providerId: string,
  eventCode: string,
  payload: Record<string, any>
): any {
  const cloudevent: any = new CloudEvent({
    source: `urn:uuid:${providerId}`,
    type: eventCode,
    datacontenttype: 'application/json',
    data: payload,
    id: uuidv4(),
  });
  return cloudevent;
}

export { main };
