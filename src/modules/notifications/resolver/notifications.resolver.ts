

import { Query, Resolver,Mutation,Args } from '@nestjs/graphql';
import { NotificationService } from '../service/notifications.service';
import {Notification, CreateNotificationInput } from '../models/notifications.model'


@Resolver('Notifications')
export class NotificationsResolver {
  constructor(private readonly notificationsService: NotificationService) {}

  @Query('notifications')
   async getNotifications() {
    return this.notificationsService.findAll();
  }
  @Mutation(/* istanbul ignore next */ () => Notification)
  createNotifications(@Args('input') input: CreateNotificationInput) {
    return this.notificationsService.create(input);
  }
  
}

  

  

