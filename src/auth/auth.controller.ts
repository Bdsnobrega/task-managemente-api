import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthResponseDto } from './auth.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(
    @Body() { username, password }: { username: string; password: string },
  ): Promise<AuthResponseDto> {
    return await this.authService.signIn(username, password);
  }
}
