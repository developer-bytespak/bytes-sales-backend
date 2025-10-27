import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';

// AuthController;

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {

  }
}

