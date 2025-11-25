import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { EmailsService } from './emails.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('email')
export class EmailsController {
  constructor(private readonly emailService: EmailsService) { }


  @UseGuards(JwtAuthGuard)
  @Post('send')
  async sendEmail(@Body() body: any, @Req() req) {
    // Assuming you store user tokens after Google login

    const user = req.user;

    console.log("user in EMail", user);
    if(!user){
      throw new Error('User not found. Please re-login with Google.');
    }

    const dbUser = await this.emailService.getUserByEmail(user.email);

    if (!dbUser || !dbUser.refreshToken) {
      throw new Error('Refresh token missing. Please re-login with Google.');
    }

    const refreshToken = dbUser.refreshToken;
    console.log("refreshToken in Email", refreshToken);
    const senderEmail = dbUser.email;

    // Agar Access Token valid hai toh use karein, warna Refresh Token use hoga
    const currentAccessToken = user.accessToken; // <--- Bilkul sahi nikaala!
    console.log("currentAccessToken in Email", currentAccessToken);

    const payload={
      to: "aymi.coding@gmail.com",
      subject: "Test Email",
      text: "This is a test email",
    }

    return this.emailService.sendEmail(
      refreshToken,
      senderEmail,
      payload.to, // receiver
      payload.subject, // subject
      payload.text, // body
      currentAccessToken // <--- Ab isko service ko bhej dein
    );
  }
}
