import { displayNotification } from './notifications';

type WebSocketMessageListener = (data: any) => void;

let socket: WebSocket | null = null;
const listeners: WebSocketMessageListener[] = [];
const messageQueue: any[] = [];

function flushQueue() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  while (messageQueue.length > 0) {
    const nextMessage = messageQueue.shift();
    if (nextMessage) {
      socket.send(JSON.stringify(nextMessage));
    }
  }
}

export function connectWebSocket() {
  if (socket) {
    return;
  }

  // Use 10.0.2.2 for Android Emulator, or your Railway URL for production
  const IS_PRODUCTION = true; // Toggle this when deploying
  const SOCKET_URL = IS_PRODUCTION 
    ? 'wss://YOUR-WEBSOCKET-APP-NAME.up.railway.app' 
    : 'ws://10.0.2.2:8080';

  console.log(`Connecting to WebSocket at ${SOCKET_URL}...`);
  socket = new WebSocket(SOCKET_URL);

  socket.onopen = () => {
    console.log('WebSocket connection opened');
    flushQueue();
  };

  socket.onmessage = (event) => {
    console.log('Received WebSocket message:', event.data);
    let parsed;
    try {
      parsed = JSON.parse(event.data);
    } catch (e) {
      parsed = { type: 'message', data: event.data };
    }

    listeners.forEach((listener) => listener(parsed));

    if (parsed.title && parsed.body) {
      displayNotification(parsed.title, parsed.body, parsed.data);
    }
  };

  socket.onerror = (error) => {
    console.error('WebSocket error:', error);
  };

  socket.onclose = (event) => {
    console.log('WebSocket connection closed:', event.reason);
    socket = null;
    setTimeout(connectWebSocket, 5000);
  };
}

export function subscribeWebSocket(onMessage: WebSocketMessageListener) {
  listeners.push(onMessage);

  return () => {
    const index = listeners.indexOf(onMessage);
    if (index !== -1) {
      listeners.splice(index, 1);
    }
  };
}

export function sendWebSocketMessage(payload: any) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
    return;
  }

  messageQueue.push(payload);
}

export function disconnectWebSocket() {
  if (socket) {
    socket.close();
    socket = null;
  }
}
