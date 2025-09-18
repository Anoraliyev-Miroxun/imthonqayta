import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Response } from 'express';
import { config } from 'src/config/env.config';
import { getSuccess } from 'src/infrastructure/response/get-success-res';
import { IToken } from 'src/infrastructure/token/interface.token';
import { TokenService } from 'src/infrastructure/token/Token';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(private readonly jwt: TokenService) {}

  async newToken(repository: Repository<any>, token: string) {
    const data: any = await this.jwt.verifyToken(
      token,
      config.token.REFRESH_KEY!,
    );
    if (!data) {
      throw new UnauthorizedException('Refresh token expired');
    }
    const user = await repository.findOne({ where: { id: data?.id } });
    if (!user) {
      throw new ForbiddenException('Forbidden user');
    }
    const paylod: IToken = {
      id: user.id,
      role: user.role,
    };
    const accessToken = await this.jwt.accessToken(paylod);
    return getSuccess({ token: accessToken });
  }

  async signOut(
    repository: Repository<any>,
    token: string,
    res: Response,
    tokenKey: string,
  ) {
    const data: any = await this.jwt.verifyToken(
      token,
      config.token.REFRESH_KEY!,
    );
    if (!data) {
      throw new UnauthorizedException('Refresh token expired');
    }
    const user = await repository.findOne({ where: { id: data?.id } });
    if (!user) {
      throw new ForbiddenException('Forbidden user');
    }
    res.clearCookie(tokenKey);
    return getSuccess({});
  }
}