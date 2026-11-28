import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);

  console.log('🚀 GraphQL Playground : http://localhost:3000/graphql');
  console.log('📦 REST (so sánh)     : http://localhost:3000/rest/users/1');
}
bootstrap();
