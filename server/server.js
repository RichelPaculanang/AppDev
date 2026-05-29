const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });
const clients = new Set();

function broadcast(message, sender) {
  const payload = typeof message === 'string' ? message : JSON.stringify(message);

  for (const client of clients) {
    if (client !== sender && client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  }
}

wss.on('connection', (ws) => {
  console.log('Client connected');
  clients.add(ws);

  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);

    let parsed;
    try {
      parsed = JSON.parse(message);
    } catch (error) {
      parsed = { type: 'message', data: message };
    }

    broadcast(parsed, ws);
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    clients.delete(ws);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });

  ws.send(JSON.stringify({ type: 'server.connected', message: 'Connected to WebSocket server.' }));
});

console.log('WebSocket server is running on ws://localhost:8080');
