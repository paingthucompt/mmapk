import bcrypt from 'bcryptjs';
import { prisma } from '../src/config/prisma.js';

async function main() {
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'Admin@123';
  const clientPassword = process.env.SEED_CLIENT_PASSWORD ?? 'Client@123';

  const [adminHash, clientHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(clientPassword, 10),
  ]);

  const client = await prisma.client.upsert({
    where: { contactEmail: 'client@example.com' },
    update: {
      name: 'Example Client',
      contactPhone: '+66 1234 5678',
      preferredCurrency: 'THB',
      deductionPercent: 5,
    },
    create: {
      name: 'Example Client',
      contactEmail: 'client@example.com',
      contactPhone: '+66 1234 5678',
      preferredCurrency: 'THB',
      deductionPercent: 5,
      platformAccounts: {
        create: {
          platform: 'FACEBOOK',
          accountIdentifier: 'FB-123456',
        },
      },
    },
    include: {
      platformAccounts: true,
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {
      name: 'System Admin',
      passwordHash: adminHash,
      role: 'admin',
    },
    create: {
      name: 'System Admin',
      email: 'admin@example.com',
      passwordHash: adminHash,
      role: 'admin',
    },
  });

  await prisma.user.upsert({
    where: { email: 'clientuser@example.com' },
    update: {
      name: 'Client User',
      passwordHash: clientHash,
      clientId: client.id,
      role: 'client',
    },
    create: {
      name: 'Client User',
      email: 'clientuser@example.com',
      passwordHash: clientHash,
      role: 'client',
      clientId: client.id,
    },
  });

  console.log('Seed completed.');
  console.log(`Admin credentials: admin@example.com / ${adminPassword}`);
  console.log(`Client credentials: clientuser@example.com / ${clientPassword}`);
}

main()
  .catch((error) => {
    console.error('Seed failed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
