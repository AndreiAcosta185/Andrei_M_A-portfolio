import React from 'react';
import { createPortal } from 'react-dom';

/**
 * Renders popups directly into <body>, outside the page sections. Each section is its own
 * stacking layer (relative z-10), which kept popups underneath the fixed navbar and the
 * footer. From <body>, a popup's z-index competes with the navbar's, so it covers it.
 */
export const Portal: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  typeof document === 'undefined' ? null : createPortal(children, document.body);

/** Stacking level for popups: above the navbar (z-50) and footer (z-10). */
export const POPUP_Z = 'z-[100]';
