
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export interface NotificationInput {
    message: string;
    status?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
}

export interface UpdateNotificationInput {
    message?: Nullable<string>;
    status?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
}

export interface OrderInput {
    orderId: string;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal?: Nullable<string>;
    status?: Nullable<string>;
}

export interface IQuery {
    notifications(): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
    notificationsByStatus(status: string): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
    getAllOrders(): Nullable<Nullable<Order>[]> | Promise<Nullable<Nullable<Order>[]>>;
    findOrderById(salesId: string): Nullable<Order> | Promise<Nullable<Order>>;
}

export interface IMutation {
    createNotification(createNotificationInput: NotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
    updateNotification(notificationId: string, updateNotificationInput: UpdateNotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
    createOrder(createOrderInput: OrderInput): Nullable<Order> | Promise<Nullable<Order>>;
    updateOrder(salesId: string, updateOrderInput: OrderInput): Nullable<Order> | Promise<Nullable<Order>>;
    deleteOrder(salesId: string): Nullable<Order> | Promise<Nullable<Order>>;
}

export interface Notification {
    notificationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
    message?: Nullable<string>;
    status?: Nullable<string>;
}

export interface Order {
    salesId: string;
    orderId: string;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal?: Nullable<string>;
    status?: Nullable<string>;
}

export type DateTime = any;
type Nullable<T> = T | null;
