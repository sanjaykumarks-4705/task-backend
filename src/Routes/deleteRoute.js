import express from 'express'
import deleteUser from '../controller/deleteUser.js';

const AuthDelete = express.Router();
AuthDelete.delete('/delete/:id',deleteUser);

export default AuthDelete