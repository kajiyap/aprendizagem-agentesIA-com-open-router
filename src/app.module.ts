import { Module } from '@nestjs/common';
import { OpenAIController } from './agents/agents.controller';
import { OpenAIService } from './agents/agents.service';

@Module({
  imports: [],
  controllers: [OpenAIController],
  providers: [OpenAIService],
})
export class AppModule {}
