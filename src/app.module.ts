import { DynamooseModule } from 'nestjs-dynamoose';

import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';

import { NotificationModule } from './modules/notifications/notifications.module';
import { OrderModule } from './modules/orders/orders.module';


@Module({
  imports: [
    ConfigModule.forRoot(),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: ['./**/*.graphql'],
      introspection: true,
      playground: true,
      definitions: {
        path: './modules/vmswrite/models/graphql.model.ts',
      },
    }),
    DynamooseModule.forRoot({
      local: false,
      logger: true,
      aws: {
        accessKeyId: "AKIA4W6OPMARER5XIKPU", //process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: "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",//process.env.AWS_SECRET_ACCESS_KEY,
        region: "us-east-1" //process.env.REGION
      },
    }),
    NotificationModule,
	OrderModule,
  ],
})
export class AppModule { }
