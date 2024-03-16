import { Schema } from 'dynamoose';

export const NotificationSchema = new Schema({
    notificationId: {
    type: String,
    hashKey: true,
  },
  date: {
    type: String,
  },
  
  status: {
    type: String,
  },
  notificationTypes: {
    type: String,
  },
  message: {
    type: String,
  },
});


  