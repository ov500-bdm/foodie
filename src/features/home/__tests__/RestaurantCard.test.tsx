import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { RestaurantCard } from '../components/RestaurantCard';
import { MOCK_RESTAURANTS } from '@shared/constants/mockData';

describe('RestaurantCard Component', () => {
  it('renders restaurant details correctly', async () => {
    const mockRest = MOCK_RESTAURANTS[0];
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <RestaurantCard restaurant={mockRest} onPress={() => {}} />
      );
    });

    expect(tree?.toJSON()).toBeTruthy();
  });
});
