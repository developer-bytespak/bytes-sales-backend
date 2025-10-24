import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class CallsGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('call')
  handleCall(@MessageBody() data: any): void {
    // TODO: Implement call handling logic
    this.server.emit('call', data);
  }
}

