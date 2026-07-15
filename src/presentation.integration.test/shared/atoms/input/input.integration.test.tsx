import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Input } from '../../../../presentation/shared/atoms/input';
import React from 'react';

describe('Input Integration', () => {
  it('renders input with placeholder', () => {
    const { getByPlaceholderText } = render(<Input placeholder="Enter text" />);
    expect(getByPlaceholderText('Enter text')).toBeDefined();
  });
});
