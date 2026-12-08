import express from 'express';
import {body} from 'express-validator';
import {getMe, postLogin} from '../controllers/auth-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';
import {validationErrors} from '../middlewares/error-handlers.js';

const authRouter = express.Router();

/**
 * @apiDefine all No authentication needed.
 */

/**
 * @apiDefine token Logged in user access only
 * Valid authentication token must be provided within request.
 */

/**
 * @apiDefine UnauthorizedError
 * @apiError UnauthorizedError User name or password invalid.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 401 Unauthorized
 *     Unauthorized
 */

/**
 * @apiDefine InvalidTokenError
 * @apiError InvalidToken Authentication token was missing or invalid.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 403 Forbidden
 *     {
 *       "message": "invalid token"
 *     }
 */

/**
 * @api {post} /auth/login Login
 * @apiVersion 1.0.0
 * @apiName PostLogin
 * @apiGroup Authentication
 * @apiPermission all
 *
 * @apiDescription Sign in and get an authentication token for the user.
 *
 * @apiBody {String} username Username of the user.
 * @apiBody {String} password Password of the user.
 *
 * @apiParamExample {json} Request-Example:
 *    {
 *      "username": "NewUser",
 *      "password": "mysecretpassword"
 *    }
 *
 * @apiSuccess {Number} user_id User's unique ID.
 * @apiSuccess {String} username Username of the user.
 * @apiSuccess {String} email Email of the user.
 * @apiSuccess {Number} user_level_id User role ID (1 = admin, 2 = regular user).
 * @apiSuccess {String} created_at Account creation timestamp.
 * @apiSuccess {String} token JWT token for user authentication.
 *
 * @apiSuccessExample Success-Response:
 *    HTTP/1.1 200 OK
 *    {
 *      "user_id": 6,
 *      "username": "NewUser",
 *      "email": "newuser@example.com",
 *      "user_level_id": 2,
 *      "created_at": "2026-12-08T20:04:00.000Z",
 *      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *    }
 *
 * @apiUse UnauthorizedError
 */
authRouter
  .route('/login')
  .post(
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required'),
    validationErrors,
    postLogin,
  );

/**
 * @api {get} /auth/me Request information about current user
 * @apiVersion 1.0.0
 * @apiName GetMe
 * @apiGroup Authentication
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiDescription Get user profile data decoded from the JWT authentication token.
 *
 * @apiSuccess {Number} user_id Id of the User.
 * @apiSuccess {String} username Username of the User.
 * @apiSuccess {String} email Email of the User.
 * @apiSuccess {Number} user_level_id User level id of the User.
 * @apiSuccess {Number} iat Token creation timestamp.
 * @apiSuccess {Number} exp Token expiration timestamp.
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "user_id": 6,
 *       "username": "NewUser",
 *       "email": "newuser@example.com",
 *       "user_level_id": 2,
 *       "iat": 1796761518,
 *       "exp": 1796847918
 *     }
 *
 * @apiUse InvalidTokenError
 */
authRouter.route('/me').get(authenticateToken, getMe);

export default authRouter;