import pkg from '@prisma/client';
import 'dotenv/config';
const { PrismaClient } = pkg;

const prisma = new PrismaClient(); 

// Prisma versão >= 7.0.0
// const prisma2 = new PrismaClient({
//     accelerateUrl: process.env.DATABASE_URL
// });

export default prisma;

