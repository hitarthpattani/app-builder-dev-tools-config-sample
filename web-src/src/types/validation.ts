/*
 * <license header>
 */

// Form Validation Types

/**
 * Validation state for form fields
 * Compatible with React Spectrum validation states
 */
export type ValidationState = 'valid' | 'invalid' | undefined;

/**
 * Validation result for a single field
 * Provides validation status and error messages
 */
export interface FieldValidationResult {
  /** Whether the field is valid */
  isValid: boolean;
  /** Validation state for UI components */
  state: ValidationState;
  /** Error message if validation failed */
  errorMessage?: string;
  /** Warning message for non-critical issues */
  warningMessage?: string;
}

/**
 * Validation rules for form fields
 * Defines validation criteria and behavior
 */
export interface ValidationRule {
  /** Rule identifier */
  name: string;
  /** Rule description */
  description?: string;
  /** Validation function */
  validator: (value: any) => boolean;
  /** Error message when validation fails */
  errorMessage: string;
  /** Whether this rule is required */
  required?: boolean;
}

/**
 * JSON input validation specifically for action forms
 * Handles JSON parsing and validation
 */
export interface JsonValidationResult extends FieldValidationResult {
  /** Parsed JSON object if valid */
  parsedValue?: Record<string, any>;
  /** JSON parsing error details */
  parseError?: {
    message: string;
    line?: number;
    column?: number;
  };
}

/**
 * Form validation context
 * Manages validation state for entire forms
 */
export interface FormValidationContext {
  /** Validation results for each field */
  fields: Record<string, FieldValidationResult>;
  /** Whether the entire form is valid */
  isFormValid: boolean;
  /** Global form errors */
  formErrors: string[];
  /** Validation mode (immediate, onBlur, onSubmit) */
  validationMode: 'immediate' | 'onBlur' | 'onSubmit';
}
