const { Server } = require('node:http');
const { appendFileSync } = require('node:fs');

const emit = Server.prototype.emit;
Server.prototype.emit = function (event, ...args) {
  if (event === 'request') {
    const [request] = args;
    if (request.method === 'GET' && request.url === '/api/products') {
      appendFileSync(process.env.HW06_HEADER_CAPTURE, JSON.stringify({
        receivedAt: new Date().toISOString(),
        method: request.method,
        path: request.url,
        studentId: request.headers['x-student-id'] ?? null
      }) + '\n');
    }
  }
  return emit.call(this, event, ...args);
};
