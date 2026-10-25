import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { AdminEntity } from './admin.entity';
import { ADMIN_REPOSITORY } from '../database/database.tokens';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    @Inject(ADMIN_REPOSITORY) private readonly admins: Repository<AdminEntity>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: { sub: string }) {
    const admin = await this.admins.findOneBy({ id: payload.sub });
    if (!admin) throw new UnauthorizedException('Admin account no longer exists.');
    return { id: admin.id, email: admin.email, role: admin.role };
  }
}
