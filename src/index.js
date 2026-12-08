import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mediaRouter from './routes/media-router.js';
import userRouter from './routes/user-router.js';
import {logRequest} from './middlewares/logger.js';
import authRouter from './routes/auth-router.js';
import {errorHandler, notFoundHandler} from './middlewares/error-handlers.js';

const hostname = '127.0.0.1';
const app = express();
const port = 3000;

// CSP pois päältä, jotta apidoc-dokumentaation sisäiset skriptit toimivat selaimessa
app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    error: {
      message: 'Too many login attempts, please try again later.',
      status: 429,
    },
  },
});

app.use(generalLimiter);
app.use('/api/auth/login', authLimiter);

app.set('view engine', 'pug');
app.set('views', 'src/views');

app.use(logRequest);

app.use(express.json({limit: '100kb'}));

// CORS-asetukset
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  }),
);

app.use('/', express.static('public'));

// Tarjoillaan generoitu API-dokumentaatio osoitteessa /docs
app.use('/docs', express.static('docs'));

app.get('/api', (req, res) => {
  res.render('index', {
    title: 'Example REST api',
    message: 'Dummy /items endpoint API for now.',
  });
});

app.use('/api/media', mediaRouter);
app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});