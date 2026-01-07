// usine.gateway.ts
import { Injectable } from '@nestjs/common';
import { WebSocketGateway, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { UsineService } from './usine.service';
import { Socket } from 'socket.io';

@WebSocketGateway()
@Injectable()
export class UsineGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly usineService: UsineService) {}

  // This will be called when a client connects
  handleConnection(client: Socket) {
    console.log('Client connected: ', client.id);
  }

  // This will be called when a client disconnects
  handleDisconnect(client: Socket) {
    console.log('Client disconnected: ', client.id);
  }

  // Handling the 'findUsine' event sent by the client
  @SubscribeMessage('findUsine')
  async handleFindUsine(@MessageBody() searchQuery: string, @ConnectedSocket() client: Socket) {
    try {
      const usine = await this.usineService.findAll();  // Get all usines (can be optimized by adding a query in the service)
      const filteredUsines = usine.filter((usine) =>
        usine.nom.toLowerCase().includes(searchQuery.toLowerCase())
      );

      // Emit the filtered usines back to the client
      client.emit('usineFound', filteredUsines);
    } catch (error) {
      client.emit('error', 'Error while searching for usine');
    }
  }

  // Additional WebSocket logic can go here...
}
