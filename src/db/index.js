import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema.js';

const connectionString = process.env.DATABASE_URL || 'mysql://root:password@127.0.0.1:3306/learn_sum_db';

// Create the connection pool
const poolConnection = mysql.createPool(connectionString);

// Create the Drizzle database client
export const db = drizzle(poolConnection, { schema, mode: "default" });
