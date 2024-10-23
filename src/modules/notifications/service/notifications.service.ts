

import { Injectable } from '@nestjs/common';

import { Notification, NotificationInput } from '../../../graphql.model';
import { InjectModel, Model } from 'nestjs-dynamoose';
import { NotificationKey } from '../dynamodb/interface/notifications.interface'
import * as uuid from 'uuid';



@Injectable()
export class NotificationService {
  constructor(
    @InjectModel('Notification')
    private notificationModel: Model<Notification, NotificationKey>,
  ) { }
  create(input: NotificationInput) {
      const val = this.notificationModel.create({
      ...input,
      notificationId: uuid.v4(),
    });

    return val;
  }

  update(key: NotificationKey, notification: Partial<Notification>) {
    return this.notificationModel.update(key, notification);
  }

  findOne(key: NotificationKey) {
    return this.notificationModel.get(key);
  }
  findAll() {
    return this.notificationModel.scan().exec();
  }

  findByStatus(status: string) {
    return this.notificationModel.scan('status').eq(status).exec();
  }

}
