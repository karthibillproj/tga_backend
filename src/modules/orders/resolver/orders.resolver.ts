

import { Query, Resolver,Mutation,Args } from '@nestjs/graphql';
import { OrderService } from '../service/orders.service';
import {Order, CreateOrderInput } from '../models/orders.model'


@Resolver('Orders')
export class OrdersResolver {
  constructor(private readonly ordersService: OrderService) {}

  @Query('orders')
   async getOrders() {
    return this.ordersService.findAll();
  }
  @Mutation(/* istanbul ignore next */ () => Order)
  createOrders(@Args('input') input: CreateOrderInput) {
    return this.ordersService.create(input);
  }
  
}

  

  

