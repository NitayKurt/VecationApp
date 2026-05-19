import request from 'supertest';
import { AppDataSource } from '../src/data-source';
import app from '../src/app';

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  await AppDataSource.initialize();
  // seed users
  const userRepo = AppDataSource.getRepository('User');
  await userRepo.save({ email: 'alice@example.com', name: 'Alice', role: 'Requester', passwordHash: '$2a$10$abcdefghijklmnopqrstuv' });
  await userRepo.save({ email: 'bob@example.com', name: 'Bob', role: 'Validator', passwordHash: '$2a$10$abcdefghijklmnopqrstuv' });
});

afterAll(async () => {
  await AppDataSource.destroy();
});

describe('Auth and Vacations API', () => {
  it('returns 400 for missing login', async () => {
    const res = await request(app).post('/api/auth/login').send({});
    expect(res.status).toBe(400);
  });
});
