import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import dbConnnection from './src/config/db.js';
import AuthGet from './src/Routes/getRoute.js';
import AuthUpdate from './src/Routes/updateRoute.js';
import AuthDelete from './src/Routes/deleteRoute.js';
import AuthCreate from './src/Routes/createRoute.js';

dotenv.config();
let port = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cors());
await dbConnnection();

app.use('/api/task',AuthCreate);
app.use('/api/task', AuthGet);
app.use('/api/task',AuthUpdate);
app.use('/api/task', AuthDelete);

app.listen(port , ()=>{
    console.log("Server connected to port =",port)
});