import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import vacationRoutes from './routes/vacations';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/vacations', vacationRoutes);

export default app;
