import React from 'react';
import { render } from '@testing-library/react';
import { describe, it } from 'vitest';
import { App } from './app/index.tsx';

describe('App', () => {
  it('renders without crashing', () => {
    try {
      render(<App />);
      console.log("RENDER SUCCESS!");
    } catch (e) {
      console.error("RENDER ERROR:", e);
      throw e;
    }
  });
});
