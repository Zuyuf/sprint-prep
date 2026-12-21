import Fastify from 'fastify';
import { checkDatabase, pool } from './db.js';

const app = Fastify({ logger: true });

app.get('/health', async (request, reply) => {
  try {
    await checkDatabase();
    return { status: 'ok', database: 'up' };
  } catch (error) {
    request.log.error(error, 'Database health check failed');
    return reply.code(503).send({ status: 'error', database: 'down' });
  }
});

async function shutdown(): Promise<void> {
  await app.close();
  await pool.end();
}

process.once('SIGINT', () => void shutdown());
process.once('SIGTERM', () => void shutdown());

await app.listen({ host: '0.0.0.0', port: Number(process.env.PORT ?? 3000) });
