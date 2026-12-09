import { Controller, Get } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { CurrentUser, type AuthUser } from './auth/current-user.decorator.js';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @AllowAnonymous()
  @Get()
  health() {
    return { status: 'ok' };
  }

  @Get('me') // authentication only: any logged-in user
  me(@CurrentUser() user: AuthUser) {
    return user;
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
