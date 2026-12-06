import { Module } from '@nestjs/common';
import { CourcesController } from './cources.controller.js';
import { CourcesService } from './cources.service.js';

@Module({
  controllers: [CourcesController],
  providers: [CourcesService]
})
export class CourcesModule {
  
}
