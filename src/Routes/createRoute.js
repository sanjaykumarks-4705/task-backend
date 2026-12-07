import express from 'express'
import userRegister from '../controller/createUser.js';

const AuthCreate = express.Router();

AuthCreate.post('/register' , userRegister);

export default AuthCreate