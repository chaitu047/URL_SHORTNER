import express from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import urlRouter from './routes/url.routes.js';
configDotenv();

const app = express();
app.use(cors("*"));
app.use(express.json());
app.use('/', urlRouter);

await connectDB();

app.listen(process.env.APP_PORT, () => {
    console.log(`App is listening at port ${process.env.APP_PORT}`);
})