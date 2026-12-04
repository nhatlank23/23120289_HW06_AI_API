const { Server } = require('node:http');
const { appendFileSync } = require('node:fs');

const emit = Server.prototype.emit;
Server.prototype.emit = function (event, ...args) {
  if (event === 'request' && process.env.HW06_FR04_CAPTURE) {
    const [request] = args;
    appendFileSync(process.env.HW06_FR04_CAPTURE, JSON.stringify({
      receivedAt: new Date().toISOString(),
      method: request.method,
      path: request.url,
      studentId: request.headers['x-student-id'] ?? null
    }) + '\n');
  }
  return emit.call(this, event, ...args);
};
