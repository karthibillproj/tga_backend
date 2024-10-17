import { Injectable } from "@nestjs/common";
import { InjectModel, Model } from "nestjs-dynamoose";
import { SaleReturnItemKey } from "../dynamodb/interface/saleReturnItem.interface";
import { SaleReturnItem } from "src/graphql.model";
import { OrderKey } from "@modules/orders/dynamodb/interface/orders.interface";


@Injectable()
export class SaleReturnItemService {
    constructor(
        @InjectModel('SaleReturnItem')
        private srItemModel: Model<SaleReturnItem, SaleReturnItemKey>
    ) { }
    create(soItem: SaleReturnItem) {
        const result = this.srItemModel.create(soItem);
        return result;
    }

    async getreturnItemsBySaleId(orderKey: OrderKey) {
        return (await this.srItemModel.scan('salesId').eq(orderKey.salesId).exec()).map(function(item){
            return item;
        });
    }
}