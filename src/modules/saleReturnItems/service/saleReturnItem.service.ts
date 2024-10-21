import { Injectable } from "@nestjs/common";
import { InjectModel, Model } from "nestjs-dynamoose";
import { SaleReturnItemKey } from "../dynamodb/interface/saleReturnItem.interface";
import { SaleReturnItem } from "src/graphql.model";
import { OrderKey } from "@modules/orders/dynamodb/interface/orders.interface";
import { Condition } from "dynamoose";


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

    async getReturnItems(orderKey: OrderKey, orderId: string) {
        let roCondition = new Condition().where('salesId').eq(orderKey.salesId).or().where('originalOrderId').eq(orderId);
        return (await this.srItemModel.scan(roCondition).exec()).map(function (item) {
            return item;
        });
    }
}