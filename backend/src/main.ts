import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Aktifkan CORS agar frontend React (Vite) bisa mengakses API (Modul 10)
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Validasi global berbasis DTO (Modul 2 & 9)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Backend SkyTicket berjalan di http://localhost:${port}/api/v1`);
}
bootstrap();
