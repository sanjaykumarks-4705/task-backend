import express from 'express'
import retrieve from '../controller/getUser.js';

const AuthGet = express.Router();
AuthGet.get('/users',retrieve);

export default AuthGet;