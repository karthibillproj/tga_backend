import { DynamooseModule } from 'nestjs-dynamoose';

import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

import { NotificationModule } from './modules/notifications/notifications.module';
import { OrderModule } from './modules/orders/orders.module';
import { ReportModule } from './modules/reports/report.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: ['./**/*.graphql'],
      introspection: true,
      playground: true,
      definitions: {
        path: './src/graphql.model.ts',
      },
    }),
    DynamooseModule.forRoot({
      local: false,
      logger: true,
      aws: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        region: process.env.AWS_DEFAULT_REGION
      },
    }),
    NotificationModule,
    OrderModule,
    ReportModule
  ]
})
export class AppModule { }
