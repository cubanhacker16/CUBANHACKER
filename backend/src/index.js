import Fastify from 'fastify';
import cors from '@fastify/cors';
import { WebSocketServer } from 'ws';
import { setupRoutes } from './routes.js';
import { setupWebSocketServer } from './websocket.js';
import { setupAmqp } from './amqp.js';

async function main() {
  const fastify = Fastify({ logger: true });

  await fastify.register(cors, { origin: true });

  setupRoutes(fastify);
  await setupAmqp();

  const PORT = process.env.PORT || 3001;

  try {
    await fastify.listen({ port: Number(PORT), host: '0.0.0.0' });
    console.log(`Server is running on port ${PORT}`);

    const wss = new WebSocketServer({ server: fastify.server });
    setupWebSocketServer(wss);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }

  process.on('SIGINT', async () => {
    console.log('Shutting down server...');
    await fastify.close();
    process.exit(0);
  });

  fastify.get('/health', async () => {
  return { status: 'ok' };
});
}

main();
