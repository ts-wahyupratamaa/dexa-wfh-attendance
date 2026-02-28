require('dotenv/config');
/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

async function hashPassword(plainPassword) {
  try {
    const bcrypt = require('bcrypt');
    const rounds = Number(process.env.BCRYPT_SALT_ROUNDS || 12);
    return await bcrypt.hash(plainPassword, rounds);
  } catch {
    throw new Error('bcrypt package is required. Run: npm install bcrypt');
  }
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is required to run seed.');
  }
  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  const email = (process.env.HR_ADMIN_DEFAULT_EMAIL || 'hr.admin@company.local')
    .trim()
    .toLowerCase();
  const password = process.env.HR_ADMIN_DEFAULT_PASSWORD || 'ChangeMe123!';

  const passwordHash = await hashPassword(password);
  
  await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      role: 'HR_ADMIN',
      isActive: true,
      deletedAt: null,
      employeeId: null,
    },
    create: {
      email,
      passwordHash,
      role: 'HR_ADMIN',
      isActive: true,
      employeeId: null,
    },
  });

  await prisma.$disconnect();
  console.log(`Seeded default HR admin: ${email}`);
}

main().catch(async (error) => {
  console.error('Seed failed:', error);
  process.exitCode = 1;
});
