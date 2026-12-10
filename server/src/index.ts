import express from 'express';
import { profileRouter } from './profile';

const app = express();
app.use(express.json());
app.use('/api/profile', profileRouter);

app.listen(3001, () => console.log('API: http://localhost:3001'));
