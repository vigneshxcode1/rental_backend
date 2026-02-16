import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import twilio from 'twilio';

@Injectable()
export class AuthService {
  private client;

  constructor(private config: ConfigService) {
    this.client = twilio(
      this.config.get<string>('TWILIO_ACCOUNT_SID'),
      this.config.get<string>('TWILIO_AUTH_TOKEN'),
    );
  }

  // 📩 Send OTP
  async sendOtp(phone: string) {
    return this.client.verify.v2
      .services(this.config.get<string>('TWILIO_VERIFY_SERVICE'))
      .verifications.create({
        to: phone,
        channel: 'sms',
      });
  }

  // ✅ Verify OTP
  async verifyOtp(phone: string, code: string) {
    return this.client.verify.v2
      .services(this.config.get<string>('TWILIO_VERIFY_SERVICE'))
      .verificationChecks.create({
        to: phone,
        code,
      });
  }
}
