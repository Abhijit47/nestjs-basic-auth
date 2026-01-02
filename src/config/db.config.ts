import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions.js';

import { registerAs } from '@nestjs/config';
import * as path from 'path';

/**
 * This is a factory function that returns the PostgresConnectionOptions.
 * Factory functions are return a class instance or object or a class.
 *
 */
// export default (): PostgresConnectionOptions => ({
//   url: process.env.DATABASE_URL,
//   type: 'postgres',
//   port: process.env.DATABASE_PORT
//     ? parseInt(process.env.DATABASE_PORT, 10)
//     : 5432,
//   // same
//   // entities: [path.resolve(__dirname, '..', '**', '*.entity.{ts,js}')],

//   entities: [path.join(__dirname, '..', '**', '*.entity.{ts,js}')],
//   synchronize: true, // Note: set to false in production
// });

/**
 * Custom configuration values
 */
// export default registerAs('dbConfig.dev', (): PostgresConnectionOptions => {
//   return {
//     url: process.env.DATABASE_URL,
//     type: 'postgres',
//     username: process.env.DBNAME,
//     password: process.env.DBPASS,
//     port: process.env.DATABASE_PORT
//       ? parseInt(process.env.DATABASE_PORT, 10)
//       : 5432,
//     // same
//     // entities: [path.resolve(__dirname, '..', '**', '*.entity.{ts,js}')],

//     entities: [path.join(__dirname, '..', '**', '*.entity.{ts,js}')],
//     synchronize: true, // Note: set to false in production}
//   };
// });

/**
 * Factory function for seeding - returns plain PostgresConnectionOptions
 */
export const getDbConfig = (): PostgresConnectionOptions => {
  return {
    url: process.env.DATABASE_URL, // when seed pls use the string url
    type: 'postgres',
    port: process.env.DATABASE_PORT
      ? parseInt(process.env.DATABASE_PORT, 10)
      : 5432,
    entities: [path.join(__dirname, '..', '**', '*.entity.{ts,js}')],
    synchronize: true,
  };
};

/**
 * Custom configuration values for NestJS
 */
export default registerAs('dbConfig.dev', getDbConfig);
