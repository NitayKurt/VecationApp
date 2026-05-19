import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { User } from './entity/User';
import { VacationRequest } from './entity/VacationRequest';

dotenv.config();

const isTest = process.env.NODE_ENV === 'test';

export const AppDataSource = new DataSource(
  isTest
    ? {
        type: 'sqlite',
        database: ':memory:',
        synchronize: true,
        logging: false,
        entities: [User, VacationRequest],
      }
    : {
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: +(process.env.DB_PORT || 5432),
        username: process.env.DB_USER || 'dev',
        password: process.env.DB_PASS || 'dev',
        database: process.env.DB_NAME || 'vacman',
        synchronize: true,
        logging: false,
        entities: [User, VacationRequest],
        migrations: ['./dist/migration/*.js'],
      }
);
