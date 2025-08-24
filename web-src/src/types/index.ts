/*
 * <license header>
 */

// Main Types Export
// Centralized export point for all shared types

// Adobe Integration Types
export type {
  IMSProps,
  RuntimeProps,
  ConfigurationData,
  HistoryData,
  AdobeIntegrationProps,
} from './adobe';

// UI and Theme Types
export type {
  AppTheme,
  LayoutConfig,
  ErrorBoundaryState,
  ErrorBoundaryProps,
  LoadingState,
  ModalConfig,
} from './ui';

// Navigation Types
export type {
  NavigationItem,
  NavigationConfig,
  NavigationEvent,
  BreadcrumbItem,
} from './navigation';

// Action System Types
export type {
  ActionConfig,
  ActionItem,
  ActionResponse,
  ActionInvocationResult,
  ActionInvocationParams,
  ActionExecutionState,
} from './actions';

// Validation Types
export type {
  ValidationState,
  FieldValidationResult,
  ValidationRule,
  JsonValidationResult,
  FormValidationContext,
} from './validation';
