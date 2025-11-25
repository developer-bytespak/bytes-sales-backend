import { Controller, Get, UseGuards, Req, UnauthorizedException, Post, Res, Next } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { Response, Request } from 'express';
import { JwtAuthGuard } from './jwt-auth.guard';
import * as jwt from 'jsonwebtoken';
import * as passport from 'passport';

// AuthController;

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  googleAuth(@Req() req: Request, @Res() res: Response, @Next() next) {
    // Check if user already has a valid cookie
    const token = req.cookies?.jwt;

    // console.log("token", req.cookies);
    // console.log("process.env.JWT_SECRET", process.env.JWT_SECRET);
    
    if (token) {
      try {
        return res.redirect('http://localhost:3000/dashboard');
      } catch (e) {
        res.clearCookie('jwt', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
        });
      }
    }
    
    passport.authenticate('google', {  scope: [
      'email',
      'profile',
      'https://www.googleapis.com/auth/gmail.send', // explicitly allow sending emails
    ], prompt: 'consent' ,accessType: 'offline'})(req, res, next);
  }

  @Get('google/redirect')
@UseGuards(AuthGuard('google'))
async googleRedirect(@Req() req, @Res({ passthrough: true }) res: Response) {
  const authResult = await this.authService.googleLogin(req.user);

  if (!authResult || typeof authResult === 'string' || !authResult.accessToken) {
    throw new UnauthorizedException('Authentication failed');
  }

  res.cookie('jwt', authResult.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 2 * 60 * 60 * 1000, // 2 hours
  });

  
  return res.redirect("http://localhost:3001/form");
}

@Post('refresh')
refreshAccessToken(@Req() req, @Res({ passthrough: true }) res: Response) {
  const refreshToken = req.cookies.refresh_token;
  
  // Validate refreshToken and generate new access token
  const newAccessToken = 'NEW_DUMMY_JWT';

  res.cookie('jwt', newAccessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 2 * 60 * 60 * 1000, // 2 hours
  });

  return { message: 'Access token refreshed successfully' };
}

@UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req) {
    return {
      message: 'User authenticated!',
      user: req.user,
    };
  }


  @Get('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    console.log("logout called successfully");
    res.clearCookie('jwt', { httpOnly: true, sameSite: 'lax', path: '/' });
    return { message: 'Logged out successfully' };
  }
  
  

  
}



  


