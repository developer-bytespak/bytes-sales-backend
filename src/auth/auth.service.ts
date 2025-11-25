import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as dotenv from 'dotenv';
import { UserRole, AgentStatus } from '../../generated/prisma/enums';
dotenv.config();

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) { }
    login(email: string, password: string) {
        return 'Login successful';
    };  
    async googleLogin(user: any) {
        console.log("user", user);
        if (!user) {
            return 'No user from Google';
        }

        const existingUser = await this.prisma.user.findUnique({
            where: {
                email: user.email,
            },
        });

        

        if (!existingUser) {
            const payload = {
                email: user.email,
                name: user.name,
                googleId: user.google_id,
                role: UserRole.agent,
                agent_status: AgentStatus.AVAILABLE,
                agent_extension: "101",
                is_active: true,
                refreshToken: user?.refreshToken,
                refresh_token_expires_at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
            };
            const newUser = await this.prisma.user.create({
                data: payload,
            });
            
         
            return {
                user: newUser,
                accessToken:user?.accessToken,
                refreshToken:user?.refreshToken,
            };
        }
        else {
            // Else update refresh token for existing user
            await this.prisma.user.update({
                where: { id: existingUser.id },
                data: {
                    refreshToken:user?.refreshToken,
                    refresh_token_expires_at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
                },
            });

         

            return {
                user: existingUser,
                accessToken:user?.accessToken,
                refreshToken:user?.refreshToken,
            };
        }




    }

}

