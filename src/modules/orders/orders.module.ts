import { Module } from '@nestjs/common';
import { OrderSchema } from './dynamodb/schema/orders.schema'
import { DynamooseModule } from 'nestjs-dynamoose';


import { OrdersResolver } from './resolver/orders.resolver';
import { OrderService } from './service/orders.service';
//import { RabbitmqPublisherService } from 'src/rabbitmq-publisher/rabbitmq-publisher.service';
//import { RabbitmqConsumerService } from 'src/rabbitmq-consumer/rabbitmq-consumer.service';
import { SaleOrderItemModule } from '@modules/saleOrderItem/saleOrderItem.module';
import { SaleReturnItemModule } from '@modules/saleReturnItems/saleReturnItem.module';

@Module({
  imports: [
    DynamooseModule.forFeature([{
      name: 'Order',
      schema: OrderSchema,
      options: {
        tableName: 'salesOrders',
      },
    },
    ]),
    SaleOrderItemModule,
    SaleReturnItemModule
  ],
  providers: [OrderService, OrdersResolver,
    // RabbitmqPublisherService, 
    // RabbitmqConsumerService
    ],
})
export class OrderModule { }
