

import { Query, Resolver, Mutation, Args } from '@nestjs/graphql';
import { OrderService } from '../service/orders.service';
import { Order, OrderInput } from '../../../graphql.model'


@Resolver('Orders')
export class OrdersResolver {
  constructor(private readonly ordersService: OrderService) { }

  @Query('getAllOrders')
  async getOrders() {
    return this.ordersService.findAll();
  }

  @Query('findOrderById')
  async findOneById(@Args('salesId') salesId: String): Promise<Order> {
    return this.ordersService.findById({ salesId: salesId });
  }

  @Mutation('createOrder')
  async createOrder(@Args('createOrderInput') args: OrderInput): Promise<Order> {
    return await this.ordersService.create(args);
  }

  @Mutation('updateOrder')
  async updateOrder(@Args('salesId') salesId: String, @Args('updateOrderInput') updateOrderInput: OrderInput): Promise<Order> {
    return await this.ordersService.update({ salesId: salesId }, updateOrderInput);
  }


  @Mutation('deleteOrder')
  deleteOrder(@Args('salesId') salesId: String) {
    return this.ordersService.delete({ salesId });
  }
}





