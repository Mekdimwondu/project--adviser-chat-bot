import { Controller, Post, Body, InternalServerErrorException, } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { SendMessageDto } from 'src/gemini/dto/sent-message.dto'; // Import the new DTO

@Controller()
export class GeminiController {
  constructor(private readonly geminiService: GeminiService) {}

  @Post('/chat')
  async sendMessage(@Body() sendMessageDto: SendMessageDto) {
    
    try {
      const reply = await this.geminiService.sendMessage(sendMessageDto.message);
      return { reply };
    } catch (error) {
      throw new InternalServerErrorException('Failed to get response from the AI model.');
    }
  }
}
