import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Button } from '../../../../presentation/shared/atoms/button';
import React from 'react';

describe('Button Integration', () => {
  it('renders button with children', () => {
    const { getByText } = render(<Button>Click Me</Button>);
    expect(getByText('Click Me')).toBeDefined();
  });
});
