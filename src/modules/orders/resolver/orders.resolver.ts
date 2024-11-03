

import { Query, Resolver, Mutation, Args } from '@nestjs/graphql';
import { OrderService } from '../service/orders.service';
import { CreateOrderRequest, Order, OrderInput, OrderModel } from '../../../graphql.model'
import * as uuid from 'uuid';
import { SaleOrderItemService } from '@modules/saleOrderItem/service/saleOrderItem.service';
import { SaleReturnItemService } from '@modules/saleReturnItems/service/saleReturnItem.service';
import { Utils } from 'src/Utils';

@Resolver('Orders')
export class OrdersResolver {
  constructor(
    private readonly ordersService: OrderService,
    private readonly soItemSvc: SaleOrderItemService,
    private readonly srItemSvc: SaleReturnItemService
  ) { }

  @Query('getAllOrders')
  async getOrders() {
    return this.ordersService.findAll();
  }

  @Query('findOrderById')
  async findOneById(@Args('salesId') salesId: string): Promise<Order> {
    const orderModel = await this.ordersService.findById({ salesId: salesId });
    const orderItems = await this.soItemSvc.getLineItemsBySaleId({ salesId: salesId });
    const returnItems = await this.srItemSvc.getReturnItems({ salesId: salesId }, orderModel.orderId);
    const orderObj = {
      ...orderModel,
      lineItems: orderItems,
      returnItems: returnItems
    }
    return Utils.CreatePromise<Order>(orderObj);
  }

  @Mutation('createOrder')
  async createOrder(@Args('createOrderInput') args: CreateOrderRequest): Promise<Order> {
    const customerSaleId = uuid.v4();
    const soItemSvc = this.soItemSvc;
    const srItemSvc = this.srItemSvc;
    await Promise.all(
      args.lineItems.map(async function (litem) {
        let litemObj = Object.create(null);
        litemObj.orderId = args.orderInput.orderId;
        litemObj.price = litem.price;
        litemObj.salesId = customerSaleId;
        litemObj.productId = litem.productId
        litemObj.productName = litem.productName
        litemObj.quantity = litem.quantity
        if (args.orderInput.originalOrderId) {
          litemObj.originalOrderId = args.orderInput.originalOrderId
          litemObj.saleReturnItemId = uuid.v4();
          litemObj.returnReason = litem.returnReason
          litemObj.returnStatus = litem.returnStatus
          await srItemSvc.create(litemObj)
        }
        else {
          litemObj.saleOrderItemId = uuid.v4();
          await soItemSvc.create(litemObj)
        }
      })
    );
    const orderModel = await this.ordersService.create(args, { salesId: customerSaleId });
    const orderItems = await this.soItemSvc.getLineItemsBySaleId({ salesId: customerSaleId });
    const returnItems = await this.srItemSvc.getReturnItems({ salesId: customerSaleId }, orderModel.orderId);
    const orderObj: Order = {
      ...orderModel,
      lineItems: orderItems,
      returnItems: returnItems
    }
    return Utils.CreatePromise<Order>(orderObj);
  }

  @Mutation('updateOrder')
  async updateOrder(@Args('salesId') salesId: string, @Args('updateOrderInput') updateOrderInput: OrderInput): Promise<OrderModel> {
    return await this.ordersService.update({ salesId: salesId }, updateOrderInput);
  }


  @Mutation('deleteOrder')
  deleteOrder(@Args('salesId') salesId: string) {
    return this.ordersService.delete({ salesId });
  }
}





