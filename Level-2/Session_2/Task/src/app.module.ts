import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RequestIdMiddleware } from './common/middleware/request-id.middleware.js';
import { CourcesModule } from './cources/cources.module.js';
import { LessonsModule } from './lessons/lessons.module.js';

@Module({
  imports: [CourcesModule, LessonsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestIdMiddleware).forRoutes('courses', 'lessons');
  }
}