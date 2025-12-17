import dotenv from 'dotenv';
import express from 'express';

import authRouter from './routes/authroute.ts';
import connectUserDB from './connection/database.ts';

dotenv.config({ path: './src/.env' });

const app = express();
const port = process.env.PORT || 8000;


app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use(authRouter);

connectUserDB();
