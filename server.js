const { WebSocketServer } = require('ws');

const wss = new WebSocketServer({ port: 2999 });
const clients = new Map(); // ws -> { name }

wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    let msg;
    try {
      msg = JSON.parse(data);
    } catch {
      return;
    }

    if (msg.type === 'join') {
      clients.set(ws, { name: msg.name });
      broadcast({ type: 'system', text: `${msg.name} が参加しました` });
    } else if (msg.type === 'message') {
      const sender = clients.get(ws);
      if (sender) {
        broadcast({
          type: 'message',
          id: Date.now(),
          text: msg.text,
          sender: sender.name,
        });
      }
    }
  });

  ws.on('close', () => {
    const client = clients.get(ws);
    if (client) {
      clients.delete(ws);
      broadcast({ type: 'system', text: `${client.name} が退出しました` });
    }
  });
});

function broadcast(msg) {
  const data = JSON.stringify(msg);
  for (const client of wss.clients) {
    if (client.readyState === 1) {
      client.send(data);
    }
  }
}

console.log('Chat server running on ws://localhost:2999');
