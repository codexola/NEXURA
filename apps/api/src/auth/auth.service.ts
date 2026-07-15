import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuditAction } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser, JwtPayload } from '../common/types';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (existing) {
      throw new ConflictException('An account with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        passwordHash,
        name: dto.name,
        nationality: dto.nationality,
        status: 'PENDING',
        developerProfile: { create: {} },
      },
      select: { id: true, email: true, name: true, status: true },
    });

    await this.audit(null, user.id, AuditAction.CREATE, 'User', user.id);
    return user;
  }

  async login(dto: LoginDto, ip?: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
      include: { memberships: { include: { role: true } } },
    });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    if (user.status === 'DISABLED' || user.status === 'SUSPENDED') {
      throw new UnauthorizedException('Account is not active');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      isSuperAdmin: user.isSuperAdmin,
      memberships: user.memberships.map((m) => ({
        companyId: m.companyId,
        roleKey: m.role.key,
      })),
    };

    const accessToken = await this.jwt.signAsync(payload);
    await this.audit(null, user.id, AuditAction.LOGIN, 'User', user.id, ip);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isSuperAdmin: user.isSuperAdmin,
      },
    };
  }

  async me(current: AuthUser) {
    return this.prisma.user.findUnique({
      where: { id: current.id },
      select: {
        id: true,
        email: true,
        name: true,
        status: true,
        isSuperAdmin: true,
        avatarUrl: true,
        nationality: true,
        skills: true,
        memberships: {
          select: {
            companyId: true,
            title: true,
            role: { select: { key: true, name: true } },
            company: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });
  }

  private async audit(
    companyId: string | null,
    actorId: string,
    action: AuditAction,
    entity: string,
    entityId: string,
    ip?: string,
  ) {
    await this.prisma.auditLog.create({
      data: { companyId, actorId, action, entity, entityId, ip },
    });
  }
}
