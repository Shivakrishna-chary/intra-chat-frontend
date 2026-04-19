import { Client } from "@stomp/stompjs";
import { WS_BASE_URL } from "./config";

let stompClient = null;

export const connectWebSocket = (username, onMessageReceived) => {
  stompClient = new Client({
    brokerURL: WS_BASE_URL,
    reconnectDelay: 5000,

    onConnect: () => {
      console.log("Connected:", username);

      stompClient.subscribe(`/topic/chat/${username}`, (message) => {
        const msg = JSON.parse(message.body);
        onMessageReceived(msg);
      });
    },

    onStompError: (frame) => {
      console.error("WebSocket error:", frame);
    },
  });

  stompClient.activate();
};

export const sendMessage = (message) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({
      destination: "/app/chat",
      body: JSON.stringify(message),
    });
  }
};