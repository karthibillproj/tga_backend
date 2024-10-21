import { Injectable } from "@nestjs/common";
import { InjectModel, Model } from "nestjs-dynamoose";
import { SaleOrderItemKey } from "../dynamodb/interface/saleOrderItem.interface";
import { SaleOrderItem } from "src/graphql.model";
import { OrderKey } from "@modules/orders/dynamodb/interface/orders.interface";


@Injectable()
export class SaleOrderItemService {
    constructor(
        @InjectModel('SaleOrderItem')
        private soItemModel: Model<SaleOrderItem, SaleOrderItemKey>
    ) { }
    create(soItem: SaleOrderItem) {
        const result = this.soItemModel.create(soItem);
        return result;
    }

    update(key: SaleOrderItemKey, order: Partial<SaleOrderItem>) {
        return this.soItemModel.update(key, order);
    }

    delete(key: SaleOrderItemKey) {
        return this.soItemModel.delete(key);
    }

    async getLineItemsBySaleId(orderKey: OrderKey) {
        return (await this.soItemModel.scan('salesId').eq(orderKey.salesId).exec()).map(function (item) {
            return item;
        });
    }
}