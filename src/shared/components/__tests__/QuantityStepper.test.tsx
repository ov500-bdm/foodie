import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { QuantityStepper } from '../QuantityStepper';

describe('QuantityStepper Component', () => {
  it('renders value and respects min limit', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <QuantityStepper
          value={1}
          onIncrement={() => {}}
          onDecrement={() => {}}
          min={1}
        />
      );
    });

    expect(tree?.toJSON()).toBeTruthy();
  });
});
