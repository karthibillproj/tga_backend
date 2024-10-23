import { Schema } from 'dynamoose';

export const SaleReturnItemSchema = new Schema({
    saleReturnItemId: {
        type: String,
        hashKey: true,
    },
    salesId: {
        type: String,
    },
    orderId: {
        type: String
    },
    originalOrderId: {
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
        type: Number
    },
    returnReason: {
        type: String
    },
    returnStatus: {
        type: String
    }
});