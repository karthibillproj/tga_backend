
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export interface CreateNotificationInput {
    notificationId: string;
    message: string;
    status?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
}

export interface IQuery {
    notifications(): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
}

export interface IMutation {
    createNotifications(createNotificationInput: CreateNotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
}

export interface Notification {
    notificationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
    message?: Nullable<string>;
    status?: Nullable<string>;
}

export type DateTime = any;
type Nullable<T> = T | null;
