import { Schema } from 'dynamoose';

export const SaleOrderItemSchema = new Schema({
    saleOrderItemId: {
        type: String,
        hashKey: true,
    },
    salesId: {
        type: String
    },
    orderId: {
        type: String
    },
    productId: {
        type: String,
    },
    productName: {
        type: String
    },
    quantity: {
        type: Number
    },
    price: {
        type: Number,
    }
});