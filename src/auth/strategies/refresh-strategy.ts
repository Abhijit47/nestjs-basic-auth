import { Inject, Injectable } from '@nestjs/common';
import { type ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { type Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from '../auth.service';
import refreshJwtConfig from '../config/refresh-jwt.config';
import { AuthJwtPayload } from '../types/auth-jwt';

@Injectable()
export class RefreshJwtStrategy extends PassportStrategy(
  Strategy,
  'refresh-jwt',
) {
  constructor(
    @Inject(refreshJwtConfig.KEY)
    private refreshjwtConfigs: ConfigType<typeof refreshJwtConfig>,
    private authService: AuthService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: refreshjwtConfigs.secret as string,
      ignoreExpiration: false,
      passReqToCallback: true,
    });
  }

  // decoded jwt payload
  async validate(req: Request, payload: AuthJwtPayload) {
    const refreshToken = req
      .get('authorization')
      ?.replace('Bearer ', '')
      ?.trim();

    const userId = payload.sub;

    return await this.authService.validateRefreshToken(userId, refreshToken);
  }
}
