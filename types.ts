import React from 'react';

export interface Skill {
  id: string;
  name: string;
  level: string; // e.g. "Advanced", "Intermediate"
  description: string;
  position: [number, number, number]; // [x, y, z]
  color: string;
  abbr: string; // e.g. "TS", "JS"
  category: string; // e.g. "Frontend", "Backend"
  exp: string; // e.g. "4 Years"
}

// Add global JSX augmentation to ensure both Three.js elements 
// and standard HTML elements are recognized by TypeScript.
// Using an index signature [elemName: string]: any covers all cases
// including 'div', 'span', 'mesh', 'group', etc.

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}
