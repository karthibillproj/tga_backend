import { Module } from '@nestjs/common';
import {NotificationSchema} from './dynamodb/schema/notifications.schema'
import { DynamooseModule } from 'nestjs-dynamoose';


import { NotificationsResolver } from './resolver/notifications.resolver';
import { NotificationService } from './service/notifications.service';

@Module({
  imports: [
    DynamooseModule.forFeature([{
      name: 'Notification',
      schema: NotificationSchema,
      options: {
        tableName: 'notifications_table',
      },
    }]),

  ],
  providers: [NotificationService, NotificationsResolver],
})
export class NotificationModule {}
