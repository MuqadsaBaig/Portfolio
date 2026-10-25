import { Inject, Injectable, OnApplicationBootstrap, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AdminRole } from '@portfolio/shared';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { AdminEntity } from './admin.entity';
import { LoginDto } from './login.dto';
import { ADMIN_REPOSITORY } from '../database/database.tokens';

@Injectable()
export class AuthService implements OnApplicationBootstrap {
  constructor(
    @Inject(ADMIN_REPOSITORY) private readonly admins: Repository<AdminEntity>,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const email = this.config.get<string>('ADMIN_EMAIL')?.toLowerCase();
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password || (await this.admins.existsBy({ email }))) return;
    await this.admins.save({
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: AdminRole.Admin,
    });
  }

  async login(dto: LoginDto) {
    const admin = await this.admins.findOneBy({ email: dto.email.toLowerCase() });
    if (!admin || !(await bcrypt.compare(dto.password, admin.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    return {
      accessToken: await this.jwt.signAsync({ sub: admin.id, role: admin.role }),
      admin: { email: admin.email, role: admin.role },
    };
  }
}
