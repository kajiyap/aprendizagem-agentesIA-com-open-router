import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { OpenAIService } from './agents.service';

@Controller('agents')
export class OpenAIController {
  constructor(private readonly openAIService: OpenAIService) {}

  @Post()
  createAgent(@Body() body: { id: string; name: string; model: string }) {
    return this.openAIService.createAgent(body);
  }

  @Get()
  getAgents() {
    return this.openAIService.getAgents();
  }

  @Post(':agentId/message')
  async sendMessage(
    @Param('agentId') agentId: string,
    @Query('source') source: string,
    @Body('text') text: string,
  ) {
    return this.openAIService.sendMessage(agentId, source, text);
  }

  @Get(':agentId/messages')
  getMessages(@Param('agentId') agentId: string) {
    return this.openAIService.getMessages(agentId);
  }
}
