/*
 * <license header>
 */

// About component currently uses React.FC with no props
// This file is created for consistency and future extensibility

export interface AboutProps {
  // No props currently needed, but interface ready for future props
}

export interface DocumentationLink {
  href: string;
  title: string;
  description?: string;
}

// Future: Could be used for configurable documentation links
export interface DocumentationConfig {
  links: DocumentationLink[];
  title?: string;
}
