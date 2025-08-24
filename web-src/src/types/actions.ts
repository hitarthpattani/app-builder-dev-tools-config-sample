/*
 * <license header>
 */

// Adobe I/O Runtime Actions Types

/**
 * Configuration mapping for available actions
 * Maps action names to their configuration objects
 */
export interface ActionConfig {
  [actionName: string]: any;
}

/**
 * Individual action item for selection/display
 * Used in dropdowns and action lists
 */
export interface ActionItem {
  /** Action identifier/name */
  name: string;
  /** Display label for the action */
  label?: string;
  /** Action description */
  description?: string;
  /** Whether the action is currently available */
  enabled?: boolean;
}

/**
 * HTTP response from action invocation
 * Standardizes action response structure
 */
export interface ActionResponse {
  /** HTTP status code */
  status: number;
  /** Response data/payload */
  data: any;
  /** Response headers */
  headers?: Record<string, string>;
  /** Response timestamp */
  timestamp?: number;
}

/**
 * Result of action invocation including metadata
 * Provides comprehensive information about action execution
 */
export interface ActionInvocationResult {
  /** Whether the action executed successfully */
  success: boolean;
  /** Action response if successful */
  response?: ActionResponse;
  /** Error message if failed */
  error?: string;
  /** Execution duration in milliseconds */
  duration: number;
  /** Action name that was invoked */
  actionName: string;
  /** Invocation timestamp */
  timestamp: number;
}

/**
 * Action invocation parameters
 * Parameters passed to action when invoking
 */
export interface ActionInvocationParams {
  /** HTTP headers to send with the request */
  headers?: Record<string, string>;
  /** Parameters/payload to send to the action */
  params?: Record<string, any>;
  /** Timeout for the action invocation in milliseconds */
  timeout?: number;
}

/**
 * Action execution state for UI components
 * Tracks the state of action execution in forms
 */
export interface ActionExecutionState {
  /** Currently selected action */
  selectedAction: string | null;
  /** Whether an action is currently executing */
  isExecuting: boolean;
  /** Last execution result */
  lastResult: ActionInvocationResult | null;
  /** Current error message if any */
  error: string | null;
  /** Execution history */
  history: ActionInvocationResult[];
}
