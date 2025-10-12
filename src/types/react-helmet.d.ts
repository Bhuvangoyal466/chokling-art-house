// Type declarations for react-helmet-async
// This resolves any conflicts with old react-helmet references

declare module 'react-helmet' {
  // Redirect any old react-helmet imports to react-helmet-async types
  export * from 'react-helmet-async';
}

// Ensure react-helmet-async types are properly available
declare module 'react-helmet-async' {
  import { Component, ReactNode, HTMLAttributes } from 'react';

  export interface HelmetProps {
    base?: HTMLAttributes<HTMLBaseElement>;
    bodyAttributes?: HTMLAttributes<HTMLBodyElement>;
    defaultTitle?: string;
    defer?: boolean;
    encodeSpecialCharacters?: boolean;
    htmlAttributes?: HTMLAttributes<HTMLHtmlElement>;
    link?: Array<HTMLAttributes<HTMLLinkElement>>;
    meta?: Array<HTMLAttributes<HTMLMetaElement>>;
    noscript?: Array<HTMLAttributes<HTMLElement>>;
    onChangeClientState?: (newState?: Record<string, unknown>) => void;
    script?: Array<HTMLAttributes<HTMLScriptElement>>;
    style?: Array<HTMLAttributes<HTMLStyleElement>>;
    title?: string;
    titleAttributes?: HTMLAttributes<HTMLTitleElement>;
    titleTemplate?: string;
    children?: ReactNode;
  }

  export class Helmet extends Component<HelmetProps> {}

  export interface HelmetProviderProps {
    children: ReactNode;
    context?: Record<string, unknown>;
  }

  export class HelmetProvider extends Component<HelmetProviderProps> {}
}