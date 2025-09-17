import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

type Agent = {
  id: string;
  name: string;
  model: string; // ex: 'gpt-3.5-turbo' ou 'gpt-4'
};

type Message = {
  id: string;
  agentId: string;
  source: string; // 'web', 'email', etc
  role: 'user' | 'assistant';
  content: string | null;
  createdAt: Date;
};

@Injectable()
export class OpenAIService {
  private client: OpenAI;
  private agents: Agent[] = [];
  private messages: Message[] = [];

  constructor() {
    this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  createAgent(agent: Agent) {
    this.agents.push(agent);
    return agent;
  }

  getAgents() {
    return this.agents;
  }

  async sendMessage(agentId: string, source: string, text: string) {
    const agent = this.agents.find(a => a.id === agentId);
    if (!agent) throw new Error('Agente não encontrado');

    // Salva mensagem do usuário
    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      agentId,
      source,
      role: 'user',
      content: text,
      createdAt: new Date(),
    };
    this.messages.push(userMsg);

    // Envia para OpenAI
    const response = await this.client.chat.completions.create({
      model: agent.model,
      messages: [{ role: 'user', content: text }],
    });

    const assistantMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      agentId,
      source,
      role: 'assistant',
      content: response.choices[0].message.content,
      createdAt: new Date(),
    };
    this.messages.push(assistantMsg);

    return assistantMsg;
  }

  getMessages(agentId: string) {
    return this.messages.filter(m => m.agentId === agentId);
  }
}
