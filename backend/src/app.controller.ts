import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/status')
  getStatus(): object {
    return {
      status: 'ok',
      message: 'Backend NestJS est opérationnel! 🚀',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  @Get('api/info')
  getInfo(): object {
    return {
      name: 'Fullstack App Backend',
      version: '1.0.0',
      framework: 'NestJS',
      language: 'TypeScript',
      features: [
        'RESTful API',
        'CORS enabled',
        'TypeScript',
        'Hot reload',
      ],
    };
  }
}
