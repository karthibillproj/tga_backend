

import { Injectable } from '@nestjs/common';

//import { Notification } from '../models/notifications.model';
import { InjectModel, Model } from 'nestjs-dynamoose';
import {Notification,NotificationKey} from '../dynamodb/interface/notifications.interface'



@Injectable()
export class NotificationService {
  constructor(
    @InjectModel('Notification')
    private notificationModel: Model<Notification, NotificationKey>,
  ) {}
  
    findAll() {
      return this.notificationModel.scan().exec();
    }
 

}
