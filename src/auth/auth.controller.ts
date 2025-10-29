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
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // User is already authenticated, redirect to profile
        return res.redirect('/auth/profile');
      } catch (e) {
        // Invalid token, clear it and proceed with Google auth
        res.clearCookie('jwt', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
        });
      }
    }
    
    // No valid cookie, trigger Google OAuth using Passport
    passport.authenticate('google', { scope: ['email', 'profile'] , prompt: 'select_account' })(req, res, next);
  }

  @Get('google/redirect')
@UseGuards(AuthGuard('google'))
async googleRedirect(@Req() req, @Res({ passthrough: true }) res: Response) {
  console.log("req.user", req.user);
  const authResult = await this.authService.googleLogin(req.user);

  if (!authResult || typeof authResult === 'string' || !authResult.accessToken) {
    throw new UnauthorizedException('Authentication failed');
  }

  res.cookie('jwt', authResult.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 2 * 60 * 60 * 1000, // 2 hours
  });

  
  return res.redirect("http://localhost:3000/dashboard");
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

  // @Get('check-auth')
  // checkAuth(@Req() req, @Res({ passthrough: true }) res: Response) {
  //   const token = req.cookies?.jwt;

  //   if (!token) {
  //     // No cookie, force Google login
  //     return res.json({
  //       authenticated: false,
  //       requiresGoogleAuth: true,
  //       redirectTo: '/auth/google',
  //     });
  //   }

  //   try {
  //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
  //     // Cookie exists and is valid, redirect to profile
  //     return res.json({
  //       authenticated: true,
  //       requiresGoogleAuth: false,
  //       redirectTo: '/auth/profile',
  //       user: decoded,
  //     });
  //   } catch (e) {
  //     // Invalid token, clear cookie and force Google login
  //     res.clearCookie('jwt', {
  //       httpOnly: true,
  //       secure: process.env.NODE_ENV === 'production',
  //       sameSite: 'lax',
  //       path: '/',
  //     });

  //     return res.json({
  //       authenticated: false,
  //       requiresGoogleAuth: true,
  //       redirectTo: '/auth/google',
  //     });
  //   }
  // }

  @Get('logout')
  logout(@Req() req, @Res() res: Response) {
    res.clearCookie('refresh_token', { httpOnly: true, sameSite: 'lax', path: '/' });
    console.log("req.cookies", req.cookies);

    res.clearCookie('jwt', { httpOnly: true, sameSite: 'lax', path: '/' });
    return res.redirect('http://localhost:3000/auth/login');
  }
  

  
}



  


