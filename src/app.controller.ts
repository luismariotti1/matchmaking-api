import { Controller, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('match')
  async match(@Body() body: { playerId: string }) {
    return this.appService.matchmaking(body.playerId);
  }
}
