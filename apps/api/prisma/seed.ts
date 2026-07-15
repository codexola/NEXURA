import { PrismaClient, RoleScope } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const RESOURCES = [
  'company',
  'project',
  'task',
  'milestone',
  'invoice',
  'payment',
  'document',
  'channel',
  'user',
  'role',
  'customer',
  'audit',
];
const ACTIONS = ['read', 'write', 'delete', 'approve'];

// Which permission keys each default role receives.
const ROLE_PERMISSIONS: Record<string, string[]> = {
  'company-owner': ['*'],
  director: ['*'],
  'project-manager': [
    'project:read',
    'project:write',
    'task:read',
    'task:write',
    'milestone:read',
    'milestone:write',
    'milestone:approve',
    'document:read',
    'document:write',
    'channel:read',
    'channel:write',
    'customer:read',
  ],
  hr: ['user:read', 'user:write', 'document:read', 'document:write'],
  accounting: [
    'invoice:read',
    'invoice:write',
    'invoice:approve',
    'payment:read',
    'payment:write',
    'payment:approve',
  ],
  'team-lead': [
    'project:read',
    'task:read',
    'task:write',
    'milestone:read',
    'channel:read',
    'channel:write',
  ],
  developer: [
    'project:read',
    'task:read',
    'task:write',
    'milestone:read',
    'document:read',
    'channel:read',
    'channel:write',
    'invoice:read',
  ],
  qa: ['project:read', 'task:read', 'task:write', 'milestone:read'],
  customer: [
    'project:read',
    'milestone:read',
    'milestone:approve',
    'invoice:read',
    'payment:write',
    'document:read',
    'channel:read',
  ],
};

const DEFAULT_ROLES = Object.keys(ROLE_PERMISSIONS).map((key) => ({
  key,
  name: key
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' '),
}));

async function main() {
  console.log('Seeding NEXURA Enterprise OS...');

  // 1. Permissions
  const permissionKeys: string[] = [];
  for (const resource of RESOURCES) {
    for (const action of ACTIONS) {
      const key = `${resource}:${action}`;
      permissionKeys.push(key);
      await prisma.permission.upsert({
        where: { key },
        update: {},
        create: { key, resource, action },
      });
    }
  }
  const allPermissions = await prisma.permission.findMany();
  const permByKey = new Map(allPermissions.map((p) => [p.key, p.id]));

  // 2. Super admin
  const superAdminPassword = await bcrypt.hash('ChangeMe123!', 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@nexura.jp' },
    update: {},
    create: {
      email: 'admin@nexura.jp',
      passwordHash: superAdminPassword,
      name: 'NEXURA Admin',
      status: 'ACTIVE',
      emailVerified: true,
      isSuperAdmin: true,
    },
  });

  // 3. Organization + Company (tenant)
  const org = await prisma.organization.upsert({
    where: { slug: 'nexura' },
    update: {},
    create: { name: 'NEXURA Group', slug: 'nexura' },
  });

  const company = await prisma.company.upsert({
    where: { slug: 'nexura-kk' },
    update: {},
    create: {
      organizationId: org.id,
      name: 'NEXURA K.K.',
      slug: 'nexura-kk',
      address: 'Marunouchi, Chiyoda-ku, Tokyo',
      taxId: 'JP-0000000000000',
      paymentMethods: ['BANK_TRANSFER', 'CRYPTO'],
    },
  });

  // 4. Roles for the company + permission wiring
  for (const role of DEFAULT_ROLES) {
    const created = await prisma.role.upsert({
      where: { companyId_key: { companyId: company.id, key: role.key } },
      update: {},
      create: {
        companyId: company.id,
        key: role.key,
        name: role.name,
        scope: RoleScope.COMPANY,
      },
    });

    const wanted = ROLE_PERMISSIONS[role.key];
    const keys = wanted.includes('*') ? permissionKeys : wanted;
    for (const key of keys) {
      const permissionId = permByKey.get(key);
      if (!permissionId) continue;
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: { roleId: created.id, permissionId },
        },
        update: {},
        create: { roleId: created.id, permissionId },
      });
    }
  }

  const roles = await prisma.role.findMany({ where: { companyId: company.id } });
  const roleByKey = new Map(roles.map((r) => [r.key, r.id]));

  // 5. Demo developer + PM + customer users
  const pwd = await bcrypt.hash('Password123!', 10);

  const pm = await prisma.user.upsert({
    where: { email: 'pm@nexura.jp' },
    update: {},
    create: {
      email: 'pm@nexura.jp',
      passwordHash: pwd,
      name: 'Mika Tanaka',
      status: 'ACTIVE',
      emailVerified: true,
      nationality: 'Japan',
      skills: ['Delivery', 'Agile', 'Client Management'],
    },
  });

  const developer = await prisma.user.upsert({
    where: { email: 'dev@nexura.jp' },
    update: {},
    create: {
      email: 'dev@nexura.jp',
      passwordHash: pwd,
      name: 'Ada Okoye',
      status: 'ACTIVE',
      emailVerified: true,
      nationality: 'Nigeria',
      languages: ['English', 'French'],
      skills: ['TypeScript', 'NestJS', 'PostgreSQL', 'React'],
      experienceYrs: 7,
      githubUrl: 'https://github.com/example',
      developerProfile: {
        create: {
          headline: 'Senior Full-Stack Engineer',
          hourlyRate: '85.00',
          currency: 'USD',
          approved: true,
        },
      },
    },
  });

  const customerUser = await prisma.user.upsert({
    where: { email: 'client@acme.example' },
    update: {},
    create: {
      email: 'client@acme.example',
      passwordHash: pwd,
      name: 'John Client',
      status: 'ACTIVE',
      emailVerified: true,
    },
  });

  // 6. Memberships
  async function ensureMembership(userId: string, roleKey: string, title: string) {
    const roleId = roleByKey.get(roleKey);
    if (!roleId) return;
    await prisma.membership.upsert({
      where: { userId_companyId: { userId, companyId: company.id } },
      update: { roleId, title },
      create: { userId, companyId: company.id, roleId, title },
    });
  }
  await ensureMembership(pm.id, 'project-manager', 'Project Manager');
  await ensureMembership(developer.id, 'developer', 'Contractor');
  await ensureMembership(customerUser.id, 'customer', 'Client Contact');

  // 7. CRM customer + project + milestones + tasks
  const customer = await prisma.customer.create({
    data: {
      companyId: company.id,
      name: 'Acme Corp',
      contactName: 'John Client',
      contactEmail: 'client@acme.example',
      country: 'Singapore',
    },
  });

  const project = await prisma.project.create({
    data: {
      companyId: company.id,
      customerId: customer.id,
      name: 'Acme AI Support Copilot',
      code: 'ACME-1',
      status: 'ACTIVE',
      budget: '5000000.00',
      currency: 'JPY',
      milestones: {
        create: [
          { title: 'Discovery & design', amount: '1000000.00', status: 'APPROVED' },
          { title: 'MVP build', amount: '2500000.00', status: 'IN_PROGRESS' },
          { title: 'Launch & handover', amount: '1500000.00', status: 'PENDING' },
        ],
      },
      tasks: {
        create: [
          { title: 'Set up repository & CI', status: 'DONE', assigneeId: developer.id },
          { title: 'Design data model', status: 'IN_PROGRESS', assigneeId: developer.id },
          { title: 'Build RAG pipeline', status: 'TODO' },
        ],
      },
      channels: {
        create: [{ companyId: company.id, name: 'acme-general', type: 'PROJECT' }],
      },
    },
  });

  // 8. An invoice + audit entry
  await prisma.invoice.create({
    data: {
      companyId: company.id,
      projectId: project.id,
      number: 'INV-2026-0001',
      kind: 'CLIENT',
      status: 'SENT',
      amount: '2500000.00',
      currency: 'JPY',
      issuedAt: new Date(),
    },
  });

  await prisma.auditLog.create({
    data: {
      companyId: company.id,
      actorId: superAdmin.id,
      action: 'CREATE',
      entity: 'Project',
      entityId: project.id,
    },
  });

  console.log('Seed complete.');
  console.log('  Super admin: admin@nexura.jp / ChangeMe123!');
  console.log('  PM:          pm@nexura.jp / Password123!');
  console.log('  Developer:   dev@nexura.jp / Password123!');
  console.log('  Customer:    client@acme.example / Password123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
