import { Schema } from 'dynamoose';

export const OrderSchema = new Schema({
    salesId: {
    type: String,
    hashKey: true,
  },
  orderId: {
    type: String,
  },
  locationId: {
    type: String,
  },
  date: {
    type: String,
  },
  customerNo: {
    type: String,
  },
  customerEmail: {
    type: String,
  },  
  status: {
    type: String,
  },
  orderTotal: {
    type: String,
  },
});


  