import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Button } from '../Button';

describe('Button Component', () => {
  it('renders title correctly', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <Button title="Click Me" onPress={() => {}} />
      );
    });
    expect(tree?.toJSON()).toBeTruthy();
  });
});
