import { createAuraApiServer } from './apiServer.mjs';

const port = Number(process.env.AURA_API_PORT || 8787);
const server = createAuraApiServer();

server.listen(port, '127.0.0.1', () => {
  console.log(`Aura Elegance REST API listening on http://127.0.0.1:${port}`);
});
