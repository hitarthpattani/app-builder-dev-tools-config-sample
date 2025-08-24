/*
 * <license header>
 */

jest.mock('@adobe/aio-sdk', () => ({
  Core: {
    Logger: jest.fn(),
  },
}));

const { Core } = require('@adobe/aio-sdk');
const mockLoggerInstance = { info: jest.fn(), debug: jest.fn(), error: jest.fn(), warn: jest.fn() };
Core.Logger.mockReturnValue(mockLoggerInstance);

// Mock the Sample class from lib
jest.mock('./../../build/lib/sample', () => {
  const mockSample = jest.fn().mockImplementation(name => {
    const instance = {
      sayHello: jest.fn().mockReturnValue(`Hello, ${name}!`),
      getName: jest.fn().mockReturnValue(name),
    };
    // Store the name for dynamic responses
    instance._name = name;
    return instance;
  });

  return {
    Sample: mockSample,
    default: mockSample,
  };
});

const { Sample } = require('./../../build/lib/sample');
const action = require('./../../build/actions/generic/index.js');

beforeEach(() => {
  Core.Logger.mockClear();
  mockLoggerInstance.info.mockReset();
  mockLoggerInstance.debug.mockReset();
  mockLoggerInstance.error.mockReset();
  mockLoggerInstance.warn.mockReset();

  // Completely reset the Sample mock
  Sample.mockClear();
  Sample.mockReset();

  // Re-implement the mock to ensure clean state
  Sample.mockImplementation(name => {
    const instance = {
      sayHello: jest.fn().mockReturnValue(`Hello, ${name}!`),
      getName: jest.fn().mockReturnValue(name),
    };
    instance._name = name;
    return instance;
  });
});

const fakeParams = { __ow_headers: { authorization: 'Bearer fake' } };
describe('generic', () => {
  test('main should be defined', () => {
    expect(action.main).toBeInstanceOf(Function);
  });
  test('should set logger to use LOG_LEVEL param', async () => {
    await action.main({ ...fakeParams, LOG_LEVEL: 'fakeLevel' });
    expect(Core.Logger).toHaveBeenCalledWith(expect.any(String), { level: 'fakeLevel' });
  });
  test('should return an http response with Sample class greeting', async () => {
    const response = await action.main(fakeParams);
    expect(response).toEqual({
      statusCode: 200,
      body: { message: 'Hello, Guest!' },
    });
    expect(Sample).toHaveBeenCalledWith('Guest');
  });
  test('if there is an error should return a 500 and log the error', async () => {
    const fakeError = new Error('Sample class error');
    Sample.mockImplementation(() => {
      throw fakeError;
    });
    const response = await action.main(fakeParams);
    expect(response).toEqual({
      error: {
        statusCode: 500,
        body: { error: 'Internal server error' },
      },
    });
    expect(mockLoggerInstance.error).toHaveBeenCalledWith(
      'Unexpected error in generic action:',
      fakeError
    );
  });
  test('should create Sample instance with correct name', async () => {
    await action.main(fakeParams);
    expect(Sample).toHaveBeenCalledWith('Guest');
    expect(Sample).toHaveBeenCalledTimes(1);
  });
  test('should call sayHello method on Sample instance', async () => {
    const mockSampleInstance = {
      sayHello: jest.fn().mockReturnValue('Hello, Guest!'),
      getName: jest.fn().mockReturnValue('Guest'),
    };
    Sample.mockImplementation(() => mockSampleInstance);

    await action.main(fakeParams);

    expect(mockSampleInstance.sayHello).toHaveBeenCalled();
    expect(mockSampleInstance.sayHello).toHaveBeenCalledTimes(1);
  });
  test('should use provided name parameter', async () => {
    const paramsWithName = { ...fakeParams, name: 'Alice' };
    const response = await action.main(paramsWithName);

    // First check that Sample was called with the right parameter
    expect(Sample).toHaveBeenCalledWith('Alice');
    expect(Sample).toHaveBeenCalledTimes(1);

    // Then check the response
    expect(response).toEqual({
      statusCode: 200,
      body: { message: 'Hello, Alice!' },
    });
  });
  test('should handle Sample validation errors as 400 client errors', async () => {
    // Mock Sample to throw a validation error
    const validationError = new Error('Name must be a non-empty string');
    Sample.mockImplementation(() => {
      throw validationError;
    });

    const paramsWithInvalidName = { ...fakeParams, name: '' };
    const response = await action.main(paramsWithInvalidName);

    expect(response).toEqual({
      error: {
        statusCode: 400,
        body: { error: 'Invalid input: Name must be a non-empty string' },
      },
    });
    expect(mockLoggerInstance.warn).toHaveBeenCalledWith(
      'Sample validation error: Name must be a non-empty string'
    );
  });
  test('missing input request parameters, should return 400', async () => {
    const response = await action.main({});
    expect(response).toEqual({
      error: {
        statusCode: 400,
        body: { error: "missing header(s) 'authorization'" },
      },
    });
  });
});
