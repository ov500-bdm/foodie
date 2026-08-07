export interface ReviewPayload {
  restaurantId: number;
  orderId?: string;
  rating: number;
  comment: string;
}

export const reviewService = {
  async submitReview(payload: ReviewPayload): Promise<{ success: boolean; message: string }> {
    await new Promise<void>((resolve) => setTimeout(resolve, 800));

    if (payload.rating < 1) {
      throw new Error('Please select a star rating between 1 and 5');
    }

    return {
      success: true,
      message: 'Thank you! Your review has been submitted successfully 🎉',
    };
  },
};
