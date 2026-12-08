import express from 'express';
import {
  deleteMediaItem,
  getMediaItemById,
  getMediaItems,
  postMediaItem,
  putMediaItem,
} from '../controllers/media-controller.js';
import upload from '../middlewares/upload.js';
import {authenticateToken} from '../middlewares/authentication.js';
import {body, param, query} from 'express-validator';
import {validationErrors} from '../middlewares/error-handlers.js';

const mediaRouter = express.Router();

/**
 * @api {get} /media Get all media items
 * @apiVersion 1.0.0
 * @apiName GetMediaItems
 * @apiGroup Media
 * @apiPermission all
 *
 * @apiDescription Retrieve all media items, optionally limited to a specific number of records.
 *
 * @apiQuery {Number} [limit] Optional maximum number of items to return.
 *
 * @apiSuccess {Object[]} mediaItems List of media items.
 * @apiSuccess {Number} mediaItems.media_id Unique media ID.
 * @apiSuccess {Number} mediaItems.user_id ID of the user who uploaded the item.
 * @apiSuccess {String} mediaItems.filename Stored filename on the server.
 * @apiSuccess {Number} mediaItems.filesize File size in bytes.
 * @apiSuccess {String} mediaItems.media_type MIME type of the file.
 * @apiSuccess {String} mediaItems.title Media title.
 * @apiSuccess {String} mediaItems.description Media description.
 * @apiSuccess {String} mediaItems.created_at Upload timestamp.
 *
 * @apiError (400 Bad Request) ValidationError Query parameter limit is not a valid number.
 */

/**
 * @api {post} /media Upload a new media item
 * @apiVersion 1.0.0
 * @apiName PostMediaItem
 * @apiGroup Media
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiDescription Upload an image or video file (multipart/form-data, max 10 MB) with a title and optional description.
 *
 * @apiBody {String{2..}} title Title of the media item (minimum 2 characters).
 * @apiBody {String} [description] Optional description of the media item.
 * @apiBody {File} file Image or video file (.jpg, .png, .gif, .webp, .mp4, .webm).
 *
 * @apiSuccess (201 Created) {String} message Confirmation message.
 * @apiSuccess (201 Created) {Number} media_id ID of the newly created media item.
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 201 Created
 *     {
 *       "message": "New media item added.",
 *       "media_id": 15
 *     }
 *
 * @apiError (400 Bad Request) BadRequest Invalid file type, file too large, or missing title.
 * @apiUse InvalidTokenError
 */
mediaRouter
  .route('/')
  .get(
    query('limit')
      .optional()
      .isInt({min: 1})
      .withMessage('Limit must be a positive integer'),
    validationErrors,
    getMediaItems,
  )
  .post(
    authenticateToken,
    upload.single('file'),
    body('title').trim().isLength({min: 2}).withMessage('Title must be at least 2 characters'),
    validationErrors,
    postMediaItem,
  );

/**
 * @api {get} /media/:id Get media item by ID
 * @apiVersion 1.0.0
 * @apiName GetMediaItemById
 * @apiGroup Media
 * @apiPermission all
 * @apiParam {Number} id Media item's unique ID.
 *
 * @apiDescription Retrieve metadata for a single media item by its ID.
 *
 * @apiSuccess {Number} media_id Unique media ID.
 * @apiSuccess {Number} user_id Owner user ID.
 * @apiSuccess {String} filename Stored filename.
 * @apiSuccess {Number} filesize File size in bytes.
 * @apiSuccess {String} media_type MIME type.
 * @apiSuccess {String} title Media title.
 * @apiSuccess {String} description Media description.
 *
 * @apiError (404 Not Found) NotFound Media item not found.
 */

/**
 * @api {put} /media/:id Update media item
 * @apiVersion 1.0.0
 * @apiName PutMediaItem
 * @apiGroup Media
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Media item's unique ID.
 *
 * @apiDescription Update the title or description of an existing media item.
 *
 * @apiBody {String} [title] Updated title.
 * @apiBody {String} [description] Updated description.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiUse InvalidTokenError
 */

/**
 * @api {delete} /media/:id Delete media item
 * @apiVersion 1.0.0
 * @apiName DeleteMediaItem
 * @apiGroup Media
 * @apiPermission token
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Media item's unique ID.
 *
 * @apiDescription Delete a media item. Regular users can delete only their own items; admins can delete any item.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "Media item deleted."
 *     }
 *
 * @apiError (403 Forbidden) Forbidden Not authorized to delete this media item.
 * @apiUse InvalidTokenError
 */
mediaRouter
  .route('/:id')
  .get(param('id').isInt(), validationErrors, getMediaItemById)
  .put(authenticateToken, param('id').isInt(), validationErrors, putMediaItem)
  .delete(authenticateToken, param('id').isInt(), validationErrors, deleteMediaItem);

export default mediaRouter;