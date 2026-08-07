import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AuthProvider } from '@features/auth';

describe('ProfileScreen', () => {
  it('renders profile correctly inside AuthProvider', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <AuthProvider>
          <ProfileScreen />
        </AuthProvider>
      );
    });

    expect(tree?.toJSON()).toBeTruthy();
  });
});
