import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { setupSwagger } from './config/swagger.config';
import { LogErrorInterceptor } from './core/infrastructure/interceptors/log-error.interceptor';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  
  const port = process.env.PORT || 3300;
  const host = process.env.DB_HOST || 'localhost';

  // Configurar versionamiento global
  app.enableVersioning({
    type: VersioningType.URI,
    prefix: 'api/v',
    defaultVersion: '1',
  });

  // Configurar CORS
  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN', '*'),
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Authorization',
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  // Configurar Swagger
  setupSwagger(app);

  // // Configurar validación global
  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     transform: true,
  //     whitelist: true,
  //     forbidNonWhitelisted: true,
  //   }),
  // );

  // // Configurar interceptor de errores global
  // app.useGlobalInterceptors(new LogErrorInterceptor());

  await app.listen(port);

  console.log(`🚀 Application is running on: ${host}:${port}`);
  console.log(`📚 Swagger documentation: ${host}:${port}/api/docs`);
}

bootstrap();
