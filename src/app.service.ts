import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AppService {
  private queue: string[] = [];

  async matchmaking(playerId: string) {
    this.queue.push(playerId);

    if (this.queue.length < 2) {
      return { status: 'waiting' };
    }

    // Match two players
    const [p1, p2] = this.queue.splice(0, 2);

    try {
      const response = await axios.post(
        'http://localhost:2567/create-room', // Colyseus endpoint
        {
          roomName: 'tic-tac-toe',
          options: { players: [p1, p2] },
        },
      );

      const data = response.data;
      console.log('Room created in Colyseus:', data);

      return data;
    } catch (error: any) {
      console.error('Failed to create room:', error.message);
      return { status: 'error', error: error.message };
    }
  }
}
