
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class CreateOrderInput {
    salesId: string;
    orderId: string;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal?: Nullable<string>;
    status?: Nullable<string>;
}

export abstract class IQuery {
    abstract orders(): Nullable<Nullable<Order>[]> | Promise<Nullable<Nullable<Order>[]>>;
}

export abstract class IMutation {
    abstract createOrders(createOrderInput: CreateOrderInput): Nullable<Order> | Promise<Nullable<Order>>;
}

export class Order {
    salesId?: Nullable<string>;
    orderId?: Nullable<string>;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal?: Nullable<string>;
    status?: Nullable<string>;
}

export type DateTime = any;
type Nullable<T> = T | null;
