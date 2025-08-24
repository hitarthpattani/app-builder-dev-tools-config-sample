/*
 * <license header>
 */

const Sample = require('./../../build/lib/sample').default;

describe('lib/Sample', () => {
  test('Sample should be defined', () => {
    expect(Sample).toBeDefined();
    expect(typeof Sample).toBe('function');
  });

  test('should create instance with name', () => {
    const sample = new Sample('John');
    expect(sample).toBeInstanceOf(Sample);
  });

  test('should return greeting message', () => {
    const sample = new Sample('Alice');
    const greeting = sample.sayHello();
    expect(greeting).toBe('Hello, Alice!');
  });

  test('should return the stored name', () => {
    const sample = new Sample('Bob');
    const name = sample.getName();
    expect(name).toBe('Bob');
  });

  test('should work with different names', () => {
    const sample1 = new Sample('Charlie');
    const sample2 = new Sample('Diana');

    expect(sample1.sayHello()).toBe('Hello, Charlie!');
    expect(sample2.sayHello()).toBe('Hello, Diana!');
    expect(sample1.getName()).toBe('Charlie');
    expect(sample2.getName()).toBe('Diana');
  });

  test('should throw error for empty string name', () => {
    expect(() => new Sample('')).toThrow('Name must be a non-empty string');
  });

  test('should throw error for whitespace-only name', () => {
    expect(() => new Sample('   ')).toThrow('Name cannot be empty or whitespace only');
  });

  test('should throw error for non-string name', () => {
    expect(() => new Sample(null)).toThrow('Name must be a non-empty string');
    expect(() => new Sample(undefined)).toThrow('Name must be a non-empty string');
    expect(() => new Sample(123)).toThrow('Name must be a non-empty string');
  });

  test('should handle special characters in name', () => {
    const sample = new Sample('José-María');
    expect(sample.sayHello()).toBe('Hello, José-María!');
    expect(sample.getName()).toBe('José-María');
  });
});
