
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class CreateNotificationInput {
    notificationId: string;
    message: string;
    status?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
}

export abstract class IQuery {
    abstract notifications(): Nullable<Nullable<Notification>[]> | Promise<Nullable<Nullable<Notification>[]>>;
}

export abstract class IMutation {
    abstract createNotifications(createNotificationInput: CreateNotificationInput): Nullable<Notification> | Promise<Nullable<Notification>>;
}

export class Notification {
    notificationId?: Nullable<string>;
    date?: Nullable<DateTime>;
    notificationTypes?: Nullable<string>;
    message?: Nullable<string>;
    status?: Nullable<string>;
}

export type DateTime = any;
type Nullable<T> = T | null;
