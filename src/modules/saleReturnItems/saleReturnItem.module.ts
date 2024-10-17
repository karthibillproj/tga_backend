import { Module } from "@nestjs/common";
import { DynamooseModule } from "nestjs-dynamoose";
import { SaleReturnItemSchema } from "./dynamodb/schema/salereturnItem.schema";
import { SaleReturnItemService } from "./service/saleReturnItem.service";


@Module({
    imports: [
        DynamooseModule.forFeature([
            {
                name: 'SaleReturnItem',
                schema: SaleReturnItemSchema,
                options: {
                    tableName: 'salesReturnItems',
                },
            }
        ]),
    ],
    providers: [SaleReturnItemService],
    exports:[SaleReturnItemService]
})

export class SaleReturnItemModule { }

