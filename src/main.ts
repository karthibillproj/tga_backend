import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'fatal', 'error', 'warn', 'debug', 'verbose'],
  });
  app.useGlobalPipes(new ValidationPipe({
    forbidUnknownValues: false,
    disableErrorMessages: false,
    transform: true,
    enableDebugMessages: true,
    skipUndefinedProperties: true,
  }));
  app.enableCors();
  await app.listen(3002);
}
bootstrap();
