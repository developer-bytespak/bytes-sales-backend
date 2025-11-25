import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class EmailsService {
    constructor(private prisma: PrismaService) {}

    private oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_CALLBACK_URL
    );
    async getUserByEmail(email: string) {
        return this.prisma.user.findUnique({ where: { email } });
      }

  async sendEmail(refreshToken: string, senderEmail: string, to: string, subject: string, body: string, currentAccessToken?: string) {
    try {
      this.oauth2Client.setCredentials({ refresh_token: refreshToken, access_token: currentAccessToken });

      const gmail = google.gmail({ version: 'v1', auth: this.oauth2Client });

      const messageParts = [
        `From: ${senderEmail}`,
        `To: ${to}`,
        `Subject: ${subject}`,
        '',
        body,
      ];

      const rawMessage = Buffer.from(messageParts.join('\n'))
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      const result = await gmail.users.messages.send({
        userId: 'me',
        requestBody: { raw: rawMessage },
      });

      return {
        message: 'Email sent successfully',
        result: result.data,
      };
    } catch (err) {
      console.error('Error sending Gmail API email:', err);
      throw new Error('Failed to send email');
    }
  }

  
}
