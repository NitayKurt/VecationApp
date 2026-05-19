import { Router } from 'express';
import { AppDataSource } from '../data-source';
import { VacationRequest } from '../entity/VacationRequest';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// create vacation (Requester)
router.post('/', authMiddleware, requireRole('Requester'), async (req: AuthRequest, res) => {
  const { start_date, end_date, reason } = req.body;
  if (!start_date || !end_date) return res.status(400).json({ message: 'Dates required' });
  const repo = AppDataSource.getRepository(VacationRequest);
  const v = repo.create({ start_date, end_date, reason, user: req.user });
  await repo.save(v);
  res.status(201).json(v);
});

// get requests: if ?userId= then by user else all (Validator)
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  const { userId, status } = req.query;
  const repo = AppDataSource.getRepository(VacationRequest);
  const where: any = {};
  if (userId) where.user = { id: String(userId) };
  if (status) where.status = String(status);
  // If requesting all without userId ensure validator
  if (!userId && req.user?.role !== 'Validator') return res.status(403).json({ message: 'Forbidden' });
  const items = await repo.find({ where, order: { created_at: 'DESC' } });
  res.json(items);
});

// approve
router.post('/:id/approve', authMiddleware, requireRole('Validator'), async (req, res) => {
  const { id } = req.params;
  const repo = AppDataSource.getRepository(VacationRequest);
  const v = await repo.findOne({ where: { id } });
  if (!v) return res.status(404).json({ message: 'Not found' });
  v.status = 'Approved';
  await repo.save(v);
  res.json(v);
});

// reject with required comment
router.post('/:id/reject', authMiddleware, requireRole('Validator'), async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;
  if (!comment) return res.status(400).json({ message: 'Comment required when rejecting' });
  const repo = AppDataSource.getRepository(VacationRequest);
  const v = await repo.findOne({ where: { id } });
  if (!v) return res.status(404).json({ message: 'Not found' });
  v.status = 'Rejected';
  v.comments = comment;
  await repo.save(v);
  res.json(v);
});

export default router;
