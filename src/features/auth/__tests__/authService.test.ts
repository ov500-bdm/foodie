import { authService } from '../services/authService';

describe('authService', () => {
  it('requests OTP successfully for a valid 10-digit number', async () => {
    const res = await authService.requestOtp({ phone: '9876543210' });
    expect(res.success).toBe(true);
    expect(res.otp).toBe('1234');
  });

  it('fails OTP request for an invalid mobile number', async () => {
    const res = await authService.requestOtp({ phone: '123' });
    expect(res.success).toBe(false);
  });

  it('verifies valid OTP correctly', async () => {
    const res = await authService.verifyOtp({
      phone: '9876543210',
      otp: '1234',
    });
    expect(res.success).toBe(true);
    expect(res.user.phone).toContain('9876543210');
    expect(res.token).toBeTruthy();
  });

  it('throws error for invalid OTP', async () => {
    await expect(
      authService.verifyOtp({ phone: '9876543210', otp: '0000' })
    ).rejects.toThrow('Invalid OTP code');
  });
});
