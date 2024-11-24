import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as path from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

//import { RabbitmqConsumerService } from './rabbitmq-consumer/rabbitmq-consumer.service';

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
  app.enableCors({
    origin: 'http://localhost:3000', // Replace with the frontend's origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // Include credentials (e.g., cookies) if needed
  });
  //const rabbitmqConsumerService = app.get(RabbitmqConsumerService);
 // await rabbitmqConsumerService.consumeMessages();
 
 app.useStaticAssets(path.join(process.cwd(), 'public'));
  await app.listen(3002);
  
}
bootstrap();
