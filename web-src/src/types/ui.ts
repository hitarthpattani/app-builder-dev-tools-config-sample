/*
 * <license header>
 */

import { ReactNode } from 'react';

// UI and Theme Types

/**
 * Application theme configuration
 * Controls the overall visual appearance of the application
 */
export interface AppTheme {
  /** Color scheme preference */
  colorScheme: 'light' | 'dark';
  /** Custom theme object (React Spectrum theme) */
  theme?: any;
}

/**
 * Layout configuration for the main application grid
 * Defines the structure and spacing of the application layout
 */
export interface LayoutConfig {
  /** Width of the sidebar */
  sidebarWidth: string;
  /** Grid column definitions */
  contentColumns: string[];
  /** Grid area definitions */
  areas: string[];
  /** Gap between grid elements */
  gap: string;
}

/**
 * Error Boundary component state
 * Tracks error state and error information
 */
export interface ErrorBoundaryState {
  /** Whether an error has occurred */
  hasError: boolean;
  /** The error object if an error occurred */
  error?: Error;
}

/**
 * Error Boundary component props
 * Defines the children that the error boundary wraps
 */
export interface ErrorBoundaryProps {
  /** Child components to wrap with error boundary */
  children: ReactNode;
}

/**
 * Common loading state interface
 * Can be used across components that have loading states
 */
export interface LoadingState {
  /** Whether the component is in a loading state */
  isLoading: boolean;
  /** Optional loading message */
  loadingMessage?: string;
}

/**
 * Common modal/dialog configuration
 * Standardizes modal behavior across the application
 */
export interface ModalConfig {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Modal title */
  title: string;
  /** Whether the modal can be dismissed */
  isDismissible?: boolean;
  /** Callback when modal is closed */
  onClose?: () => void;
}
