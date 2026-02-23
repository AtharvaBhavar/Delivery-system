import http from 'http';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import authRoutes from './routes/auth.routes.js';
import pickupDeliveryRoutes from './routes/pickupDelivery.routes.js';
import dispatchRoutes from './routes/dispatch.routes.js';
import { trackingRouter } from './routes/tracking.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '2mb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/parcels', pickupDeliveryRoutes);
app.use('/api/dispatch', dispatchRoutes);
app.use('/api/tracking', trackingRouter(io));
app.use('/api/analytics', analyticsRoutes);

io.on('connection', (socket) => {
  socket.on('parcel:join', (parcelId) => socket.join(`parcel:${parcelId}`));
  socket.on('parcel:leave', (parcelId) => socket.leave(`parcel:${parcelId}`));
});

connectDB()
  .then(() => {
    server.listen(env.port, () => {
      console.log(`Backend running on ${env.port}`);
    });
  })
  .catch((error) => {
    console.error('Startup error', error);
    process.exit(1);
  });
