import {
  Controller,
  HttpCode,
  HttpStatus,
  NotImplementedException,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth/local-auth.guard';
import { RefreshAuthGuard } from './guards/refresh-auth/refresh-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard('local')) // passport auth guard
  // @Post('login')
  // login(@Req() req: Request) {
  //   // login logic will be implemented here
  //   return req.user;
  // }

  @HttpCode(HttpStatus.OK)
  @UseGuards(LocalAuthGuard) // custom auth guard
  @Post('login')
  async login(@Req() req: Request) {
    const user = req.user as { id: string };
    const res = await this.authService.login(user.id);
    return res;
  }

  @UseGuards(AuthGuard('local'))
  @Post('register')
  register() {
    // registration logic will be implemented here
    throw new NotImplementedException();
  }

  @UseGuards(RefreshAuthGuard)
  @Post('refresh')
  refreshToken(@Req() req: Request) {
    const user = req.user as { id: string };
    const res = this.authService.refreshToken(user.id);
    return res;
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  logout(@Req() req: Request) {
    const user = req.user as { id: string };
    return this.authService.signOut(user.id);
  }
}
