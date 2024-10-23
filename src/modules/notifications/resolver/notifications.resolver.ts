

import { Query, Resolver,Mutation,Args } from '@nestjs/graphql';
import { NotificationService } from '../service/notifications.service';
import {Notification, NotificationInput, UpdateNotificationInput } from '../../../graphql.model'


@Resolver('Notifications')
export class NotificationsResolver {
  constructor(private readonly notificationsService: NotificationService) {}

  @Query('notifications')
   async getNotifications() {
    return this.notificationsService.findAll();
  }

  @Query('notificationsByStatus')
  async getNotificationsByStatus(@Args('status') status: string) {
    return this.notificationsService.findByStatus(status);
  }


  @Mutation('createNotification')
  async createNotification(@Args('createNotificationInput') args: NotificationInput): Promise<Notification> {
    return await this.notificationsService.create(args);
  }
  
  @Mutation('updateNotification')
  async updateNotification(@Args('notificationId') notificationId: String, @Args('updateNotificationInput') updateNotificationInput: UpdateNotificationInput): Promise<Notification> {
    return await this.notificationsService.update({ notificationId: notificationId }, updateNotificationInput);
  }
  
}

  

  

