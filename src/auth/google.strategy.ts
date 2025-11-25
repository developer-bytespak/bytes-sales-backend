import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { AuthService } from './auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(private readonly authService: AuthService) {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      callbackURL: process.env.GOOGLE_CALLBACK_URL || '',
      scope: [
        'email',
        'profile',
        'https://www.googleapis.com/auth/gmail.send', // explicitly allow sending emails
      ],
      accessType: 'offline',
      prompt: 'consent',
    }as any);
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    // console.log("profile", profile);
    console.log('Access Token:', accessToken);
    console.log('Refresh Token:', refreshToken);
    // console.log('Profile:', profile);

    const { name, emails, photos, id } = profile;
    const user = {
      email: emails[0].value,
      name: `${name.givenName} ${name.familyName}`,
      google_id: id,
      accessToken,
      refreshToken,
    };
    await this.authService.googleLogin(user);
    done(null, user);
  }
}

