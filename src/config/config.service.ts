import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class ConfigService {
  constructor(private readonly nestConfig: NestConfigService) {}

  get openAiApiKey(): string {
    return this.nestConfig.get<string>('OPEN_AI_API_KEY', '');
  }
}
