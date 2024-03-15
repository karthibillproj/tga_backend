

import { Query, Resolver } from '@nestjs/graphql';
import { NotificationService } from '../service/notifications.service';


@Resolver('Notifications')
export class NotificationsResolver {
  constructor(private readonly notificationsService: NotificationService) {}

  @Query('notifications')
   async getNotifications() {
    return this.notificationsService.findAll();
  }

 
  }

  

  

