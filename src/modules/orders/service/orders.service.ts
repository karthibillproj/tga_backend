

import { Injectable } from '@nestjs/common';

import { Order,CreateOrderInput } from '../models/orders.model';
import { InjectModel, Model } from 'nestjs-dynamoose';
import {OrderKey} from '../dynamodb/interface/orders.interface'
//import * as uuid from 'uuid';



@Injectable()
export class OrderService {
  constructor(
    @InjectModel('Order')
    private orderModel: Model<Order, OrderKey>,
  ) {}
  create(input: CreateOrderInput) {
    return this.orderModel.create(input);
 //   const val = this.orderModel.create({
   //   ...input,
   //   salesId: uuid.v4(),
   // });

   // return val;
  }

  update(key: OrderKey, order: Partial<Order>) {
    return this.orderModel.update(key, order);
  }

  findOne(key: OrderKey) {
    return this.orderModel.get(key);
  }
    findAll() {
      return this.orderModel.scan().exec();
    }
 

}
