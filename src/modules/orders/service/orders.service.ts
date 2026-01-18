

import { Injectable } from '@nestjs/common';

import { CreateOrderRequest, OrderModel } from '../../../graphql.model';
import { InjectModel, Model } from 'nestjs-dynamoose';
import { OrderKey } from '../dynamodb/interface/orders.interface'

//import { RabbitmqPublisherService } from 'src/rabbitmq-publisher/rabbitmq-publisher.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel('Order')
    private orderModel: Model<OrderModel, OrderKey>,
  //  private readonly rabbitmqPublisherService: RabbitmqPublisherService
  ) { }
  async create(input: CreateOrderRequest, orderKey: OrderKey) {
    const result = await this.orderModel.create({
      ...input.orderInput,
      salesId: orderKey.salesId
    });
  //  await this.rabbitmqPublisherService.publishMessage('New Order Created with SaleID:'+result.salesId)
    return result;
  }

  update(key: OrderKey, order: Partial<OrderModel>) {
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
