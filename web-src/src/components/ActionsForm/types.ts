/*
 * <license header>
 */

// ActionsForm component specific types
// Common types are imported from shared types

import type { AdobeIntegrationProps, ValidationState } from '../../types';

// ActionsForm component props extend the common Adobe integration props
export interface ActionsFormProps extends AdobeIntegrationProps {
  // Additional ActionsForm-specific props can be added here
}

// ActionsForm specific state management
export interface ActionState {
  actionSelected: string | null;
  actionResponse: any;
  actionResponseError: string | null;
  actionHeaders: Record<string, any> | null;
  actionHeadersValid: ValidationState;
  actionParams: Record<string, any> | null;
  actionParamsValid: ValidationState;
  actionInvokeInProgress: boolean;
  actionResult: string;
}
