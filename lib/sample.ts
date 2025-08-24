/*
 * <license header>
 */

/* This file exposes a sample class for demonstration purposes */

/**
 * Sample class demonstrating shared library functionality with TypeScript best practices
 * This can be used as a template for creating shared utilities
 *
 * @example
 * ```typescript
 * const sample = new Sample('John Doe');
 * console.log(sample.sayHello()); // "Hello, John Doe!"
 * ```
 */
export class Sample {
  private readonly name: string;

  /**
   * Creates a new Sample instance
   * @param name - The name for the sample (must not be empty)
   * @throws {Error} When name is empty or invalid
   */
  constructor(name: string) {
    if (!name || typeof name !== 'string') {
      throw new Error('Name must be a non-empty string');
    }

    const trimmedName: string = name.trim();
    if (trimmedName.length === 0) {
      throw new Error('Name cannot be empty or whitespace only');
    }

    this.name = trimmedName;
  }

  /**
   * Returns a greeting message
   * @returns A personalized greeting message
   */
  public sayHello(): string {
    return `Hello, ${this.name}!`;
  }

  /**
   * Returns the stored name
   * @returns The name provided during construction
   */
  public getName(): string {
    return this.name;
  }
}

// Export as default for backward compatibility
export default Sample;
