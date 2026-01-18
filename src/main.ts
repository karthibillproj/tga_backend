import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
//import { RabbitmqConsumerService } from './rabbitmq-consumer/rabbitmq-consumer.service';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as path from 'path';

async function bootstrap() {
  console.log(process.env.AWS_DEFAULT_REGION);
  console.log(process.env.AWS_ACCESS_KEY_ID);
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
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
  app.useStaticAssets(path.join(process.cwd(), 'public'));
 // const rabbitmqConsumerService = app.get(RabbitmqConsumerService);
  //await rabbitmqConsumerService.consumeMessages();
  await app.listen(3002);
}
bootstrap();