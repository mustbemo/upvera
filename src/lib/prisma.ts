import { PrismaClient } from '../generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const globalForPrisma = global as unknown as {
  prisma?: PrismaClient;
  pool?: Pool;
};

const connectionString = process.env.DATABASE_URL;

// Pool-কেও global এ চেক করা হচ্ছে যেন HMR-এর সময় বারবার নতুন Pool তৈরি না হয়
const pool = globalForPrisma.pool || new Pool({ connectionString });
const adapter = new PrismaPg(pool);

type LockResult<T> =
  | { acquired: true; value: T }
  | { acquired: false; value?: never };

export async function withPostgresAdvisoryLock<T>(
  lockId: number,
  task: () => Promise<T>,
): Promise<LockResult<T>> {
  const client = await pool.connect();
  let acquired = false;

  try {
    const lockResult = await client.query<{ acquired: boolean }>(
      'SELECT pg_try_advisory_lock($1) AS "acquired"',
      [lockId],
    );
    acquired = lockResult.rows[0]?.acquired === true;

    if (!acquired) {
      return { acquired: false };
    }

    const value = await task();
    return { acquired: true, value };
  } finally {
    if (acquired) {
      await client.query("SELECT pg_advisory_unlock($1)", [lockId]).catch((error) => {
        console.error("Failed to release the monitor scheduler lock:", error);
      });
    }
    client.release();
  }
}

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
  globalForPrisma.pool = pool;
}
