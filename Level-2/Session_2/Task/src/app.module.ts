import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CourcesModule } from './cources/cources.module.js';
import { LessonsModule } from './lessons/lessons.module.js';


@Module({
  imports: [CourcesModule, LessonsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
