import dotenv from 'dotenv';
import { AppDataSource } from './data-source';
import app from './app';

dotenv.config();

const PORT = process.env.PORT || 4000;

AppDataSource.initialize()
  .then(() => {
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    console.error('Data source initialization error', err);
  });
