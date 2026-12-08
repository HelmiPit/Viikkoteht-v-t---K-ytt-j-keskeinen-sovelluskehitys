import express from 'express';
import {body, param} from 'express-validator';
import {
  deleteUser,
  getUserById,
  getUsers,
  postUser,
  putUser,
} from '../controllers/user-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';
import {validationErrors} from '../middlewares/error-handlers.js';

const userRouter = express.Router();

userRouter
  .route('/')
  .get(authenticateToken, getUsers)
  .post(
    body('username')
      .trim()
      .isLength({min: 3, max: 20})
      .isAlphanumeric()
      .withMessage('Username must be 3-20 alphanumeric characters'),
    body('password')
      .isLength({min: 8})
      .withMessage('Password must be at least 8 characters long'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Must be valid email address'),
    validationErrors,
    postUser,
  );

userRouter
  .route('/:id')
  .get(authenticateToken, param('id').isInt(), validationErrors, getUserById)
  .put(
    authenticateToken,
    param('id').isInt(),
    body('username').optional().trim().isLength({min: 3, max: 20}).isAlphanumeric(),
    body('email').optional().trim().isEmail().normalizeEmail(),
    body('password').optional().isLength({min: 8}),
    validationErrors,
    putUser,
  )
  .delete(authenticateToken, param('id').isInt(), validationErrors, deleteUser);

export default userRouter;