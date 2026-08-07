import { reviewService } from '../services/reviewService';

describe('reviewService', () => {
  it('submits valid review successfully', async () => {
    const res = await reviewService.submitReview({
      restaurantId: 1,
      rating: 5,
      comment: 'Delicious biryani!',
    });
    expect(res.success).toBe(true);
  });

  it('rejects review with invalid star rating', async () => {
    await expect(
      reviewService.submitReview({
        restaurantId: 1,
        rating: 0,
        comment: '',
      })
    ).rejects.toThrow('star rating');
  });
});
