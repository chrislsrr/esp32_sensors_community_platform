import * as dotenv from 'dotenv';
import { IDatabaseConfig } from './interfaces/dbConfig.interface';

dotenv.config();

export const databaseConfig: IDatabaseConfig = {
  development: {
    username: process.env.DB_USER_DEV,
    password: process.env.DB_PASS_DEV,
    database: process.env.DB_NAME_DEV,
    host: process.env.DB_HOST_DEV,
    port: process.env.DB_PORT_DEV,
    dialect: process.env.DB_DIAL_DEV,
  },
  production: {
    username: process.env.DB_USER_PRD,
    password: process.env.DB_PASS_PRD,
    database: process.env.DB_NAME_PRD,
    host: process.env.DB_HOST_PRD,
    port: process.env.DB_PORT_PRD,
    dialect: process.env.DB_DIAL_PRD,
  },
};
