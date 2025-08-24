/*
 * <license header>
 */

// Navigation and Routing Types

/**
 * Individual navigation item in sidebar or menu
 * Represents a single navigation link or menu item
 */
export interface NavigationItem {
  /** Route path for the navigation item */
  path: string;
  /** Display label for the navigation item */
  label: string;
  /** Optional icon identifier */
  icon?: string;
  /** Whether this item is currently active/selected */
  isActive?: boolean;
  /** Optional badge or count to display */
  badge?: string | number;
  /** Whether this item is disabled */
  disabled?: boolean;
  /** Child navigation items for nested menus */
  children?: NavigationItem[];
}

/**
 * Complete navigation configuration
 * Defines the structure of the application navigation
 */
export interface NavigationConfig {
  /** List of navigation items */
  items: NavigationItem[];
  /** Optional brand/logo configuration */
  brand?: {
    /** Brand/application name */
    name: string;
    /** Logo image URL or identifier */
    logo?: string;
    /** Brand link destination */
    href?: string;
  };
  /** Whether navigation is collapsible */
  collapsible?: boolean;
  /** Default collapsed state */
  defaultCollapsed?: boolean;
}

/**
 * Navigation event data
 * Passed when navigation events occur
 */
export interface NavigationEvent {
  /** The path being navigated to */
  path: string;
  /** The navigation item that was clicked */
  item: NavigationItem;
  /** Type of navigation event */
  type: 'click' | 'keyboard' | 'programmatic';
}

/**
 * Breadcrumb item for navigation trails
 * Used to show the current location in the app hierarchy
 */
export interface BreadcrumbItem {
  /** Display label for the breadcrumb */
  label: string;
  /** Path to navigate to when clicked */
  href?: string;
  /** Whether this is the current/active breadcrumb */
  isCurrentPage?: boolean;
}
