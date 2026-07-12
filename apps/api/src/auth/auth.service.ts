import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthResponse } from './types';

@Injectable()
export class AuthService {
  async login(loginDto: LoginDto): Promise<AuthResponse> {
    return {
      accessToken: '123',
      user: { id: '1', email: loginDto.email },
    };
  }

  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    return {
      accessToken: '123',
      user: { id: '1', email: registerDto.email },
    };
  }
}
