import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ClassSerializerInterceptor, ValidationPipe, VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableVersioning({
    type: VersioningType.URI
  })
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Tự động XÓA các trường không có trong DTO
      forbidNonWhitelisted: true, // Trả về LỖI 400 nếu có trường không hợp lệ
      transform: true, // Tự động ÉP KIỂU (string "42" → number 42)
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
