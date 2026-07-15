import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser } from '../common/types';

/** Default per-company roles created with every new tenant. */
const DEFAULT_ROLES: { key: string; name: string }[] = [
  { key: 'company-owner', name: 'Company Owner' },
  { key: 'director', name: 'Director' },
  { key: 'project-manager', name: 'Project Manager' },
  { key: 'hr', name: 'HR' },
  { key: 'accounting', name: 'Accounting' },
  { key: 'team-lead', name: 'Team Lead' },
  { key: 'developer', name: 'Developer' },
  { key: 'qa', name: 'QA' },
  { key: 'customer', name: 'Customer' },
];

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: {
    organizationId: string;
    name: string;
    slug: string;
    ownerUserId?: string;
  }) {
    const company = await this.prisma.company.create({
      data: {
        organizationId: dto.organizationId,
        name: dto.name,
        slug: dto.slug.toLowerCase(),
        roles: {
          create: DEFAULT_ROLES.map((r) => ({
            key: r.key,
            name: r.name,
            scope: 'COMPANY',
          })),
        },
      },
      include: { roles: true },
    });

    // Optionally assign an initial owner membership.
    if (dto.ownerUserId) {
      const ownerRole = company.roles.find((r) => r.key === 'company-owner');
      if (ownerRole) {
        await this.prisma.membership.create({
          data: {
            userId: dto.ownerUserId,
            companyId: company.id,
            roleId: ownerRole.id,
            title: 'Owner',
          },
        });
      }
    }

    return company;
  }

  /** Tenant-scoped list: super admins see all, others only their memberships. */
  listForUser(user: AuthUser) {
    if (user.isSuperAdmin) {
      return this.prisma.company.findMany({
        include: { organization: true, _count: { select: { projects: true } } },
        orderBy: { createdAt: 'desc' },
      });
    }
    const companyIds = user.memberships.map((m) => m.companyId);
    return this.prisma.company.findMany({
      where: { id: { in: companyIds } },
      include: { organization: true, _count: { select: { projects: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getForUser(id: string, user: AuthUser) {
    const isMember =
      user.isSuperAdmin || user.memberships.some((m) => m.companyId === id);
    if (!isMember) {
      throw new ForbiddenException('You do not have access to this company');
    }
    const company = await this.prisma.company.findUnique({
      where: { id },
      include: {
        organization: true,
        departments: true,
        roles: { select: { id: true, key: true, name: true } },
        _count: {
          select: { projects: true, customers: true, memberships: true },
        },
      },
    });
    if (!company) throw new NotFoundException('Company not found');
    return company;
  }
}
