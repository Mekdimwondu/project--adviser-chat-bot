import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// Import GoogleGenAI and types from the SDK
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai'; 

@Injectable()
export class GeminiService implements OnModuleInit {
  private ai: GoogleGenAI;
  private chat: Chat;
  private readonly modelName: string;

  // 1. ⚠️ CORRECTION: Defined systemPrompt using a template literal (backticks)
  private readonly systemPrompt = `You are an expert project manager and JSON formatter.
Your sole function is to take a user's project idea and return a complete project breakdown as a single, valid JSON object.
DO NOT include any conversational text, explanations, or code block delimiters (like \`\`\`json) in your response.

The JSON object MUST strictly adhere to the following schema and requirements:

{
  "projectName": "string",
  "projectGoal": "string",
  "majorInformation": {
    "timelineEstimate": "string (e.g., 6 weeks, 3 months)",
    "successMetrics": "string (e.g., 90% user retention, $10k in sales)",
    "targetAudience": "string"
  },
  "budget": {
    "totalEstimateUSD": "number",
    "laborCostUSD": "number (estimated cost for resources/salaries)",
    "toolingAndSoftwareUSD": "number",
    "contingencyBudgetUSD": "number (reserved for unexpected costs)"
  },
  "resourcesNeeded": {
    "personnel": "array of strings (e.g., Senior Developer, UX Designer, Project Manager)",
    "toolsAndSoftware": "array of strings (e.g., Jira, AWS S3, Figma)"
  },
  "stages": [
    {
      "stageName": "string",
      "stageDescription": "string",
      "tasks": [
        {
          "taskId": "number",
          "taskName": "string",
          "estimatedEffortHours": "number",
          "assignedResource": "string (e.g., Developer, Design Team)",
          "dependency": "string (ID of preceding task, or 'None')"
        }
      ]
    }
  ]
}`; // ⚠️ Ensure no extra newline or space after the closing backtick.

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.getOrThrow<string>('GEMINI_API_KEY');
    this.modelName =
      this.configService.get<string>('GEMINI_MODEL') || 'gemini-2.5-flash';

    this.ai = new GoogleGenAI({ apiKey });
  }

  onModuleInit() {
    this.chat = this.ai.chats.create({
      model: this.modelName,
      config: {
        temperature: 0.3,
        // Pass the prompt containing the instructions and schema to the model
        systemInstruction: this.systemPrompt, 
      },
    });
  }

  async sendMessage(message: string): Promise<string> {
    try {
      // 2. 💡 IMPROVEMENT: Send the user's project idea directly as the message.
      const result: GenerateContentResponse = await this.chat.sendMessage({
        message: `The user's project idea is: ${message}`, 
      });

      const text = result.text || 'No response received.';
      return text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Failed to get response from the AI model.'); 
    }
  }
}