import { Module } from '@nestjs/common';
import { RestDemoController } from './rest-demo.controller';

@Module({
  controllers: [RestDemoController],
})
export class RestDemoModule {}
