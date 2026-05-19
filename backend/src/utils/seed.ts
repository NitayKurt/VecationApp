import { AppDataSource } from '../data-source';
import bcrypt from 'bcryptjs';
import { User } from '../entity/User';

async function seed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(User);
  const existing = await repo.find();
  if (existing.length) {
    console.log('Users already seeded');
    process.exit(0);
  }
  const u1 = repo.create({ email: 'alice@example.com', name: 'Alice Requester', role: 'Requester', passwordHash: await bcrypt.hash('password', 10) });
  const u2 = repo.create({ email: 'bob@example.com', name: 'Bob Validator', role: 'Validator', passwordHash: await bcrypt.hash('password', 10) });
  await repo.save([u1, u2]);
  console.log('Seeded users: alice@example.com / password, bob@example.com / password');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
