import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class DishesGateway {
  @WebSocketServer()
  server!: Server;

  notifyDishUpdated(dish: any) {
    this.server.emit('dishUpdated', dish);
  }
}
