import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    login(email: string, password: string) {
        return 'Login successful';
    };
    async googleLogin(user: any) {
        if (!user) {
            return 'No user from Google';
        }

        // 1. **Database Check/Save:**
        //    Yahan logic aayega ki user DB mein maujood hai ya nahi.
        //    Agar maujood nahi hai, toh naya user create karein.
        // const existingUser = await this.userService.findByEmail(user.email);
        // if (!existingUser) {
        //     await this.userService.createUser(user);
        // }

        // 2. **Token Generation:** (Assuming a JWT token is the final output)
        const payload = { 
            email: user.email, 
            name:user.name,
            google_id:user.google_id,
            role:"agent",
            Agent_status:"AVAILABLE",
            Agent_extension:"101",
            is_active:true,
        };
        
        return {
            user: payload,
            accessToken: user.accessToken,
            refreshToken: user.refreshToken,
        };
    }

}

