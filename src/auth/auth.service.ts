import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as jwt from 'jsonwebtoken';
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
        if (!user) {
            return 'No user from Google';
        }

        // 1. **Database Check/Save:**
        console.log("user", user);
        //    Yahan logic aayega ki user DB mein maujood hai ya nahi.
        const existingUser = await this.prisma.user.findUnique({
            where: {
                email: user.email,
            },
        });

        

        if (!existingUser) {
            const refreshToken = jwt.sign({
                email: user.email,
                name: user.name,
            },process.env.JWT_SECRET,{ expiresIn: '30d' });
            const payload = {
                email: user.email,
                name: user.name,
                googleId: user.google_id,
                role: UserRole.agent,
                agent_status: AgentStatus.AVAILABLE,
                agent_extension: "101",
                is_active: true,
                refreshToken: refreshToken,
                refresh_token_expires_at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
            };
            const newUser = await this.prisma.user.create({
                data: payload,
            });
            const accessToken = jwt.sign({
                email: newUser.email,
                name: newUser.name,
                userId: newUser.id,
                role: newUser.role,
                agent_status: newUser.agent_status,
                agent_extension: newUser.agent_extension,
            }, process.env.JWT_SECRET,
            { expiresIn: '2h' } );
         
            return {
                user: newUser,
                accessToken,
            };
        }
        else {
            const refreshToken = jwt.sign({
                email: user.email,
                name: user.name,
            },process.env.JWT_SECRET,{ expiresIn: '30d' });
            // Else update refresh token for existing user
            await this.prisma.user.update({
                where: { id: existingUser.id },
                data: {
                    refreshToken:refreshToken,
                    refresh_token_expires_at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
                },
            });

            const accessToken = jwt.sign({
                email: existingUser.email,
                name: existingUser.name,
                userId: existingUser.id,
                role: existingUser.role,
                agent_status: existingUser.agent_status,
                agent_extension: existingUser.agent_extension,
            }, process.env.JWT_SECRET,
            { expiresIn: '2h' } );

            return {
                user: existingUser,
                accessToken,
            };
        }




    }

}

