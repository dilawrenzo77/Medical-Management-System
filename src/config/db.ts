// import { PrismaClient } from '../generated/prisma/client';
// import { PrismaPg } from '@prisma/adapter-pg';
// import { Pool } from 'pg';

// const pool = new Pool({
//     connectionString: process.env.DATABASE_URL,
// });

// const adapter = new PrismaPg(pool);

// const prisma = new PrismaClient({
//     adapter, 
//     log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
// } as any); // Type assertion to bypass the error

// const connectDB = async () =>{
//     try {
//         await prisma.$connect();
//         console.log("DATABASE connected via prisma");
//     } catch (error) {
//         console.log(`Error connecting to our DATAbase: ${error}`);
//         process.exit(1);
//     }
// }


// const disconnectDB = async () => {
//     await prisma.$disconnect();
// }


// export { prisma, connectDB, disconnectDB};

import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

// Configure the pool with explicit SSL settings for Neon
const pool = new Pool({
  host: 'ep-broad-dawn-alxclp3q-pooler.c-3.eu-central-1.aws.neon.tech',
  port: 5432,
  database: 'neondb',
  user: 'neondb_owner',
  password: 'npg_w8WA1zcQTYxr',
  ssl: {
    rejectUnauthorized: false, // Important for Neon
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

// Test the connection
pool.on('connect', () => {
  console.log('PostgreSQL pool connected');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("DATABASE connected via prisma");
  } catch (error) {
    console.log(`Error connecting to database: ${error}`);
    process.exit(1);
  }
}

const disconnectDB = async () => {
  await prisma.$disconnect();
  await pool.end();
}

export { prisma, connectDB, disconnectDB };