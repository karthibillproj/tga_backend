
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

export interface CreateOrderRequest {
    orderInput: OrderInput;
    lineItems: LineItem[];
}

export interface OrderInput {
    orderId: string;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal: string;
    status?: Nullable<string>;
    originalOrderId?: Nullable<string>;
}

export interface LineItem {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    returnReason?: Nullable<string>;
    returnStatus?: Nullable<string>;
}

export interface FilterInput {
    productId?: Nullable<string>;
    location?: Nullable<string>;
    startDate?: Nullable<string>;
    endDate?: Nullable<string>;
}

export interface IQuery {
    notifications(): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
    notificationsByStatus(status: string): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
    getAllOrders(): Nullable<Nullable<Order>[]> | Promise<Nullable<Nullable<Order>[]>>;
    findOrderById(salesId: string): Nullable<Order> | Promise<Nullable<Order>>;
    getInventoryReport(reportType: string, filters?: Nullable<FilterInput>): Nullable<Report> | Promise<Nullable<Report>>;
    getSalesTrendsReport(reportType: string, filters?: Nullable<FilterInput>): Nullable<Report> | Promise<Nullable<Report>>;
    getVendorPerformanceReport(reportType: string, filters?: Nullable<FilterInput>): Nullable<Report> | Promise<Nullable<Report>>;
    getOrderTransactionReport(reportType: string, filters?: Nullable<FilterInput>): Nullable<Report> | Promise<Nullable<Report>>;
}

export interface IMutation {
    createNotification(createNotificationInput: NotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
    updateNotification(notificationId: string, updateNotificationInput: UpdateNotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
    createOrder(createOrderInput: CreateOrderRequest): Nullable<Order> | Promise<Nullable<Order>>;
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

export interface OrderModel {
    salesId: string;
    orderId: string;
    locationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    customerNo?: Nullable<string>;
    customerEmail?: Nullable<string>;
    orderTotal?: Nullable<string>;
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
    lineItems: SaleOrderItem[];
    returnItems?: Nullable<SaleReturnItem[]>;
}

export interface Report {
    reportUrl: string;
}

export interface SaleOrderItem {
    saleOrderItemId: string;
    salesId: string;
    orderId: string;
    productId: string;
    productName?: Nullable<string>;
    quantity: number;
    price: number;
}

export interface SaleReturnItem {
    saleReturnItemId: string;
    salesId: string;
    orderId: string;
    originalOrderId: string;
    productId: string;
    productName?: Nullable<string>;
    quantity: number;
    price: number;
    returnReason: string;
    returnStatus: string;
}

export type DateTime = any;
type Nullable<T> = T | null;
