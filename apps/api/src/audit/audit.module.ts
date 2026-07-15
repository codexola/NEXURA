import {
  Controller,
  ForbiddenException,
  Get,
  Injectable,
  Module,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthUser } from '../common/types';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  list(companyId: string, user: AuthUser) {
    const allowed =
      user.isSuperAdmin ||
      user.memberships.some(
        (m) =>
          m.companyId === companyId &&
          ['company-owner', 'director', 'external-auditor'].includes(m.roleKey),
      );
    if (!allowed) {
      throw new ForbiddenException('You cannot view audit logs for this company');
    }
    return this.prisma.auditLog.findMany({
      where: { companyId },
      include: { actor: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
  }
}

@ApiTags('audit')
@ApiBearerAuth()
@Controller('audit')
class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Get()
  @ApiOperation({ summary: 'List audit logs for a company' })
  list(@Query('companyId') companyId: string, @CurrentUser() user: AuthUser) {
    return this.audit.list(companyId, user);
  }
}

@Module({
  providers: [AuditService],
  controllers: [AuditController],
  exports: [AuditService],
})
export class AuditModule {}
