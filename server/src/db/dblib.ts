import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from '../../node_modules/@types/pg/index.js'
 const pool= new pg.Pool({connectionString:process.env.DIRECT_URL})

 const adapter= new PrismaPg(pool)

 const prisma= new PrismaClient({adapter})

 export default prisma;