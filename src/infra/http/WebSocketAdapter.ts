import WebSocket from "./WebSocket";
import Ws from "ws";

export default class WebSocketAdapter implements WebSocket {
  private unityClient: any;
  private wss = new Ws.Server({ noServer: true });

  constructor() {
    this.unityClient = null;

    this.wss.on("connection", (ws: any) => {
      console.log("Unity conectado ao WebSocket!");
      this.unityClient = ws;

      ws.on("message", (message: any) => {
        console.log(`Mensagem recebida do Unity: ${message}`);
      });

      ws.on("close", () => {
        console.log("Unity desconectado.");
        this.unityClient = null;
      });
    });
  }

  on(event: any, callback: any): void {
    this.wss.on(event, callback);
  }

  emit(event: string, ...args: any[]): void {
    this.wss.emit(event, ...args);
  }

  send(data: any): void {
    if (this.isReady()) {
      this.unityClient.send(data);
    }
  }

  close(): void {
    if (this.unityClient) {
      this.unityClient.close();
    }
  }

  handleUpgrade(
    request: any,
    socket: any,
    head: any,
    callback: Function
  ): void {
    this.wss.handleUpgrade(request, socket, head, (ws: any) => {
      callback(ws);
    });
  }

  getClient(): any {
    return this.wss;
  }

  isReady(): boolean {
    return this.unityClient && this.unityClient.readyState === Ws.OPEN;
  }
}
