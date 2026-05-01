import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

// Routes
import authRoutes from './modules/auth/route';
import userRoutes from './modules/user/route';
import courseRoutes from './modules/course/route';
import categoryRoutes from './modules/category/route';
import enrollmentRoutes from './modules/enrollment/route';

const app = express();

app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});

// ── Core middleware ──────
app.use(cors({
  origin: env.CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'development' ? 'dev' : 'combined'));
}

app.get('/', (_req, res) => {
  res.send("App is running");
});

// // ── Health check ──
// app.get('/health', (_req, res) => {
//   res.json({ success: true, data: { status: 'ok', env: env.NODE_ENV }, message: 'Server is running' });
// });

// ── API Routes ──
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/user', userRoutes);        // alias expected by frontend
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/enrollments', enrollmentRoutes);

// ── 404 + Error handler ──
app.use(notFound);
app.use(errorHandler);

export default app;
