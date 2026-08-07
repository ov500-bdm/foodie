import {
  OtpRequest,
  OtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  User,
} from '../types/auth.types';

const MOCK_VALID_OTP = '1234';

export const authService = {
  async requestOtp({ phone }: OtpRequest): Promise<OtpResponse> {
    // Simulate network delay
    await new Promise<void>((resolve) => setTimeout(resolve, 800));

    if (!phone || phone.length < 10) {
      return {
        success: false,
        message: 'Please enter a valid 10-digit mobile number.',
      };
    }

    return {
      success: true,
      message: `OTP sent successfully to +91 ${phone}`,
      otp: MOCK_VALID_OTP, // Sent in response for easy testing
    };
  },

  async verifyOtp({
    phone,
    otp,
  }: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    await new Promise<void>((resolve) => setTimeout(resolve, 800));

    if (otp !== MOCK_VALID_OTP) {
      throw new Error('Invalid OTP code. Please enter 1234 to verify.');
    }

    const mockUser: User = {
      id: `usr_${Date.now()}`,
      name: 'Foodie User',
      phone: `+91 ${phone}`,
      email: 'user@foodiego.com',
      avatar: '👤',
    };

    return {
      success: true,
      token: `mock_jwt_token_${Date.now()}`,
      user: mockUser,
    };
  },
};
