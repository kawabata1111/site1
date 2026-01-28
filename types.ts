import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  tags: string[];
}

export interface Work {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
}

// "Luxury" Easing: slower start, very fast middle, extremely slow stop
export const TRANSITION_FLUID = { duration: 1.2, ease: [0.25, 1, 0.5, 1] };
export const STAGGER_DELAY = 0.08;