import express from 'express'
import update from '../controller/updateUser.js';

const AuthUpdate = express.Router();
AuthUpdate.put('/update/:id',update);

export default AuthUpdate