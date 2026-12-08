import multer from 'multer';
import path from 'path';

const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.webm'];

const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // max 10 MB
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const isMimeValid =
      file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/');
    const isExtValid = allowedExtensions.includes(ext);

    if (isMimeValid && isExtValid) {
      cb(null, true);
    } else {
      const error = new Error('Only valid image and video files are allowed!');
      error.status = 400;
      cb(error, false);
    }
  },
});

export default upload;