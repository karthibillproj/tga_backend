

import { Injectable } from '@nestjs/common';

import { Notification } from '../models/notifications.model';



@Injectable()
export class NotificationService {

  private readonly notifications: Array<Notification & { notificationId?: string }> = [
    { notificationId: '1', notificationTypes: 'Checkout', message: "This notification",status:'show' }
    ];
    findAll(): Notification[] {
      return this.notifications;
    }
 

}
