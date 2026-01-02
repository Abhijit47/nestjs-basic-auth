import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions.js';

import * as path from 'path';

/**
 * This is a factory function that returns the PostgresConnectionOptions.
 * Factory functions are return a class instance or object or a class.
 *
 */
export default (): PostgresConnectionOptions => ({
  url: process.env.DATABASE_URL,
  type: 'postgres',
  port: process.env.DATABASE_PORT
    ? parseInt(process.env.DATABASE_PORT, 10)
    : 5432,
  entities: [path.join(__dirname, '..', '**', '*.entity.{ts,js}')],
  synchronize: false, // Note: set to false in production
});
