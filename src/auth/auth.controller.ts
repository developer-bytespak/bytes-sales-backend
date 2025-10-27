import { Controller, Get, UseGuards, Req, UnauthorizedException, Post, Res } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { Response } from 'express';

// AuthController;

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(AuthGuard('google')) 
  async googleAuth(@Req() req) {
    // Yeh function Google login page par redirect karega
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

  
  return res.redirect('http://localhost:3000/dashboard');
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


  
}

