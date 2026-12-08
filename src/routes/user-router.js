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

/**
 * @api {get} /users Get all users
 * @apiVersion 1.0.0
 * @apiName GetUsers
 * @apiGroup Users
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiDescription Retrieve a list of all registered users (passwords excluded).
 *
 * @apiSuccess {Object[]} users List of user objects.
 * @apiSuccess {Number} users.user_id User's unique ID.
 * @apiSuccess {String} users.username Username.
 * @apiSuccess {String} users.email Email address.
 * @apiSuccess {Number} users.user_level_id User role ID.
 * @apiSuccess {String} users.created_at Account creation timestamp.
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       {
 *         "user_id": 1,
 *         "username": "admin",
 *         "email": "admin@example.com",
 *         "user_level_id": 1,
 *         "created_at": "2026-11-10T09:02:50.000Z"
 *       }
 *     ]
 *
 * @apiUse InvalidTokenError
 */

/**
 * @api {post} /users Register a new user
 * @apiVersion 1.0.0
 * @apiName PostUser
 * @apiGroup Users
 * @apiPermission all
 *
 * @apiDescription Create a new regular user account. The password is hashed with bcrypt before storing in the database.
 *
 * @apiBody {String{3..20}} username Alphanumeric username (3-20 characters).
 * @apiBody {String{8..}} password Password (minimum 8 characters).
 * @apiBody {String} email Valid email address.
 *
 * @apiParamExample {json} Request-Example:
 *     {
 *       "username": "NewUser",
 *       "password": "mysecretpassword",
 *       "email": "newuser@example.com"
 *     }
 *
 * @apiSuccess (201 Created) {String} message Confirmation message.
 * @apiSuccess (201 Created) {Number} user_id ID of the newly created user.
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 201 Created
 *     {
 *       "message": "New user added.",
 *       "user_id": 6
 *     }
 *
 * @apiError (400 Bad Request) ValidationError Input validation failed.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 400 Bad Request
 *     {
 *       "error": {
 *         "message": "password: Password must be at least 8 characters long",
 *         "status": 400
 *       }
 *     }
 */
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
    body('email')
      .trim()
      .isEmail()
      .normalizeEmail()
      .withMessage('Must be valid email address'),
    validationErrors,
    postUser,
  );

/**
 * @api {get} /users/:id Get user by ID
 * @apiVersion 1.0.0
 * @apiName GetUserById
 * @apiGroup Users
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id User's unique ID.
 *
 * @apiDescription Retrieve details of a single user by ID.
 *
 * @apiSuccess {Number} user_id User's unique ID.
 * @apiSuccess {String} username Username.
 * @apiSuccess {String} email Email address.
 * @apiSuccess {Number} user_level_id User role ID.
 * @apiSuccess {String} created_at Account creation timestamp.
 *
 * @apiError (404 Not Found) NotFound User not found.
 * @apiUse InvalidTokenError
 */

/**
 * @api {put} /users/:id Update user information
 * @apiVersion 1.0.0
 * @apiName PutUser
 * @apiGroup Users
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id User's unique ID.
 *
 * @apiDescription Update user profile details. Regular users can only update their own account; admins can update any user.
 *
 * @apiBody {String{3..20}} [username] Updated alphanumeric username.
 * @apiBody {String} [email] Updated email address.
 * @apiBody {String{8..}} [password] Updated password (minimum 8 characters).
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "User updated."
 *     }
 *
 * @apiError (403 Forbidden) Forbidden Not authorized or user not found.
 * @apiUse InvalidTokenError
 */

/**
 * @api {delete} /users/:id Delete user
 * @apiVersion 1.0.0
 * @apiName DeleteUser
 * @apiGroup Users
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id User's unique ID.
 *
 * @apiDescription Delete a user account. Regular users can only delete their own account; admins can delete any user.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "User deleted."
 *     }
 *
 * @apiError (403 Forbidden) Forbidden Not authorized or user not found.
 * @apiUse InvalidTokenError
 */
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