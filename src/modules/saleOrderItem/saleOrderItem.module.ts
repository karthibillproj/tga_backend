import { Module } from "@nestjs/common";
import { DynamooseModule } from "nestjs-dynamoose";
import { SaleOrderItemSchema } from "./dynamodb/schema/saleorderItem.schema";
import { SaleOrderItemService } from "./service/saleOrderItem.service";


@Module({
    imports: [
        DynamooseModule.forFeature([
            {
                name: 'SaleOrderItem',
                schema: SaleOrderItemSchema,
                options: {
                    tableName: 'salesOrderItems',
                },
            }
        ]),
    ],
    providers: [SaleOrderItemService],
    exports:[SaleOrderItemService]
})

export class SaleOrderItemModule { }

