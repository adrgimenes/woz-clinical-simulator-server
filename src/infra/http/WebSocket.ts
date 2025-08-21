export default interface WebSocket {
  on(event: string, callback: Function): void;
  emit(event: string, ...args: any[]): void;
  send(data: any): void;
  close(): void;
  handleUpgrade(request: any, socket: any, head: any, callback: Function): void;
  getClient(): any;
  isReady(): boolean;
}
