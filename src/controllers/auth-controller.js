import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {selectUserByUsername} from '../models/user-model.js';
import 'dotenv/config';

const postLogin = async (req, res) => {
  const user = await selectUserByUsername(req.body.username);
  // Vertaillaan selkokielistä salasanaa tietokannasta haettuun tiivisteeseen
  const loginOk =
    user && !user.error && (await bcrypt.compare(req.body.password, user.password));

  if (loginOk) {
    delete user.password;
    const token = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.json({...user, token});
  } else {
    res.sendStatus(401);
  }
};

const getMe = (req, res) => {
  res.json(req.user);
};

export {postLogin, getMe};