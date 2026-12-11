import express from 'express';
import { profileRouter } from './profile';
import { habitsRouter } from './habits';
import { newsRouter } from './news/router';
import { funRouter } from './fun/router';

const app = express();
app.use(express.json());
app.use('/api/profile', profileRouter);
app.use('/api/habits', habitsRouter);
app.use('/api/fun', funRouter);
app.use('/api/news', newsRouter);

app.listen(3001, () => console.log('API: http://localhost:3001'));
