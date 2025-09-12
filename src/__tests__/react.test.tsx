import React from 'react';
import { render } from '@testing-library/react';

// Simple component for testing
const SimpleComponent = () => <div>Hello World</div>;

describe('SimpleComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<SimpleComponent />);
    expect(getByText('Hello World')).toBeInTheDocument();
  });
});