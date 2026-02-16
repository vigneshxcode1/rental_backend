import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
    private jwt: JwtService,
  ) {}

  @Post('send-otp')
  sendOtp(@Body('phone') phone: string) {
    return this.authService.sendOtp(phone);
  }

  @Post('verify-otp')
  async verifyOtp(
    @Body() body: { phone: string; code: string; name?: string; gmail?: string },
  ) {
    const check = await this.authService.verifyOtp(body.phone, body.code);

    if (check.status !== 'approved') {
      return { message: 'Invalid OTP' };
    }

    let user = await this.usersService.findByPhone(body.phone);

    if (!user) {
      user = await this.usersService.createUser({
        phone: body.phone,
        name: body.name,
        gmail: body.gmail,
      });
    }

    const token = this.jwt.sign({ userId: user.id });

    return {
      token,
      user,
    };
  }
}
