

import { Injectable } from '@nestjs/common';

import { Order, OrderInput } from '../../../graphql.model';
import { InjectModel, Model } from 'nestjs-dynamoose';
import { OrderKey } from '../dynamodb/interface/orders.interface'
import * as uuid from 'uuid';
import { RabbitmqPublisherService } from 'src/rabbitmq-publisher/rabbitmq-publisher.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel('Order')
    private orderModel: Model<Order, OrderKey>,
    private readonly rabbitmqPublisherService: RabbitmqPublisherService
  ) { }
  async create(input: OrderInput) {
    const val = this.orderModel.create({
      ...input,
      salesId: uuid.v4(),
    });
    await this.rabbitmqPublisherService.publishMessage('New Order Created with SaleID:'+(await val).salesId)
    return val;
  }

  update(key: OrderKey, order: Partial<Order>) {
    return this.orderModel.update(key, order);
  }

  delete(key: OrderKey) {
    return this.orderModel.delete(key);
  }

  findById(key: OrderKey) {
    return this.orderModel.get(key);
  }

  findAll() {
    return this.orderModel.scan().exec();
  }


}
