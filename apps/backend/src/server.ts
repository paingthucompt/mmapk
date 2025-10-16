import { createServer } from 'node:http';
import { app } from './app.js';
import { env } from './config/env.js';

const server = createServer(app);
const port = env.PORT;

server.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
