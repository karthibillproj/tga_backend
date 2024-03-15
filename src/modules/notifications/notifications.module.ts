import { Module } from '@nestjs/common';


import { NotificationsResolver } from './resolver/notifications.resolver';
import { NotificationService } from './service/notifications.service';

@Module({
  imports: [],
  providers: [NotificationService, NotificationsResolver],
})
export class NotificationModule {}
