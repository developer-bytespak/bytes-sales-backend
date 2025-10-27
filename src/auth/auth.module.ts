import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { GoogleStrategy } from './google.strategy';

const googleStrategyEnabled =
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET &&
  process.env.GOOGLE_CALLBACK_URL;

@Module({
  imports: [PassportModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    ...(googleStrategyEnabled ? [GoogleStrategy] : []),
  ],
})
export class AuthModule {}
