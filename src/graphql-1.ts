
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class CreateNotesInput {
    addedBy: string;
    note: string;
    noteId?: Nullable<string>;
}

export class CreatePerformanceKPIInput {
    creationDate?: Nullable<string>;
    deleiveryDate?: Nullable<string>;
    deliveredQty?: Nullable<number>;
    isFullOrderReturned?: Nullable<boolean>;
    issueQty?: Nullable<number>;
    listOfIssues?: Nullable<string[]>;
    ordeDate?: Nullable<string>;
    orderQty?: Nullable<number>;
    perfKPIId: string;
    poNo?: Nullable<string>;
    shortfallQty?: Nullable<number>;
    updateBy?: Nullable<string>;
    updateDate?: Nullable<string>;
    vendorId: string;
}

export class CreateProductQouteInput {
    approved?: Nullable<boolean>;
    approvedBy?: Nullable<string>;
    approvedTimeStamp?: Nullable<string>;
    creationDate?: Nullable<string>;
    deliveryCost?: Nullable<number>;
    endDate?: Nullable<string>;
    leadTime?: Nullable<number>;
    price?: Nullable<number>;
    priority?: Nullable<number>;
    productId: string;
    qoute?: Nullable<string>;
    startDate?: Nullable<string>;
    storeId: string;
    toc?: Nullable<string>;
    updateBy?: Nullable<string>;
    updateDate?: Nullable<string>;
}

export class CreateQouteInput {
    approvedBy?: Nullable<string>;
    location: string;
    productQoutes: string;
    qouteId: string;
    vendorId: string;
}

export class CreateVendorInput {
    addressLine1: string;
    addressLine2?: Nullable<string>;
    city: string;
    country: string;
    loggedInUser?: Nullable<string>;
    name: string;
    primaryContactEmail: string;
    primaryContactName: string;
    primaryContactPhone: string;
    state: string;
    taxNumber?: Nullable<string>;
    vendorId: string;
    zipcode: string;
}

export class DeleteNotesInput {
    noteId: string;
}

export class DeletePerformanceKPIInput {
    perfKPIId: string;
    vendorId: string;
}

export class DeleteProductQouteInput {
    productId: string;
    storeId: string;
}

export class DeleteQouteInput {
    qouteId: string;
    vendorId: string;
}

export class DeleteVendorInput {
    vendorId: string;
}

export class ModelSizeInput {
    between?: Nullable<Nullable<number>[]>;
    eq?: Nullable<number>;
    ge?: Nullable<number>;
    gt?: Nullable<number>;
    le?: Nullable<number>;
    lt?: Nullable<number>;
    ne?: Nullable<number>;
}

export class TableBooleanFilterInput {
    attributeExists?: Nullable<boolean>;
    eq?: Nullable<boolean>;
    ne?: Nullable<boolean>;
}

export class TableFloatFilterInput {
    attributeExists?: Nullable<boolean>;
    between?: Nullable<Nullable<number>[]>;
    eq?: Nullable<number>;
    ge?: Nullable<number>;
    gt?: Nullable<number>;
    le?: Nullable<number>;
    lt?: Nullable<number>;
    ne?: Nullable<number>;
}

export class TableIDFilterInput {
    attributeExists?: Nullable<boolean>;
    beginsWith?: Nullable<string>;
    between?: Nullable<Nullable<string>[]>;
    contains?: Nullable<string>;
    eq?: Nullable<string>;
    ge?: Nullable<string>;
    gt?: Nullable<string>;
    le?: Nullable<string>;
    lt?: Nullable<string>;
    ne?: Nullable<string>;
    notContains?: Nullable<string>;
    size?: Nullable<ModelSizeInput>;
}

export class TableIntFilterInput {
    attributeExists?: Nullable<boolean>;
    between?: Nullable<Nullable<number>[]>;
    eq?: Nullable<number>;
    ge?: Nullable<number>;
    gt?: Nullable<number>;
    le?: Nullable<number>;
    lt?: Nullable<number>;
    ne?: Nullable<number>;
}

export class TableNotesFilterInput {
    addedBy?: Nullable<TableStringFilterInput>;
    creationDate?: Nullable<TableStringFilterInput>;
    note?: Nullable<TableStringFilterInput>;
    noteId?: Nullable<TableStringFilterInput>;
}

export class TablePerformanceKPIFilterInput {
    creationDate?: Nullable<TableStringFilterInput>;
    deleiveryDate?: Nullable<TableStringFilterInput>;
    deliveredQty?: Nullable<TableIntFilterInput>;
    isFullOrderReturned?: Nullable<TableBooleanFilterInput>;
    issueQty?: Nullable<TableIntFilterInput>;
    listOfIssues?: Nullable<TableStringFilterInput>;
    ordeDate?: Nullable<TableStringFilterInput>;
    orderQty?: Nullable<TableIntFilterInput>;
    perfKPIId?: Nullable<TableStringFilterInput>;
    poNo?: Nullable<TableStringFilterInput>;
    shortfallQty?: Nullable<TableIntFilterInput>;
    updateBy?: Nullable<TableStringFilterInput>;
    updateDate?: Nullable<TableStringFilterInput>;
    vendorId?: Nullable<TableStringFilterInput>;
}

export class TableProductQouteFilterInput {
    approved?: Nullable<TableBooleanFilterInput>;
    approvedBy?: Nullable<TableStringFilterInput>;
    approvedTimeStamp?: Nullable<TableStringFilterInput>;
    creationDate?: Nullable<TableStringFilterInput>;
    deliveryCost?: Nullable<TableFloatFilterInput>;
    endDate?: Nullable<TableStringFilterInput>;
    leadTime?: Nullable<TableIntFilterInput>;
    price?: Nullable<TableFloatFilterInput>;
    priority?: Nullable<TableIntFilterInput>;
    productId?: Nullable<TableStringFilterInput>;
    qoute?: Nullable<TableStringFilterInput>;
    startDate?: Nullable<TableStringFilterInput>;
    storeId?: Nullable<TableStringFilterInput>;
    toc?: Nullable<TableStringFilterInput>;
    updateBy?: Nullable<TableStringFilterInput>;
    updateDate?: Nullable<TableStringFilterInput>;
}

export class TableQouteFilterInput {
    approvedBy?: Nullable<TableStringFilterInput>;
    location?: Nullable<TableStringFilterInput>;
    productQoutes?: Nullable<TableStringFilterInput>;
    qouteId?: Nullable<TableStringFilterInput>;
    vendorId?: Nullable<TableStringFilterInput>;
}

export class TableStringFilterInput {
    attributeExists?: Nullable<boolean>;
    beginsWith?: Nullable<string>;
    between?: Nullable<Nullable<string>[]>;
    contains?: Nullable<string>;
    eq?: Nullable<string>;
    ge?: Nullable<string>;
    gt?: Nullable<string>;
    le?: Nullable<string>;
    lt?: Nullable<string>;
    ne?: Nullable<string>;
    notContains?: Nullable<string>;
    size?: Nullable<ModelSizeInput>;
}

export class TableVendorFilterInput {
    addressLine1?: Nullable<TableStringFilterInput>;
    addressLine2?: Nullable<TableStringFilterInput>;
    city?: Nullable<TableStringFilterInput>;
    country?: Nullable<TableStringFilterInput>;
    loggedInUser?: Nullable<TableStringFilterInput>;
    name?: Nullable<TableStringFilterInput>;
    primaryContactEmail?: Nullable<TableStringFilterInput>;
    primaryContactName?: Nullable<TableStringFilterInput>;
    primaryContactPhone?: Nullable<TableStringFilterInput>;
    state?: Nullable<TableStringFilterInput>;
    taxNumber?: Nullable<TableStringFilterInput>;
    vendorId?: Nullable<TableStringFilterInput>;
    zipcode?: Nullable<TableStringFilterInput>;
}

export class UpdateNotesInput {
    addedBy: string;
    note: string;
}

export class UpdatePerformanceKPIInput {
    creationDate?: Nullable<string>;
    deleiveryDate?: Nullable<string>;
    deliveredQty?: Nullable<number>;
    isFullOrderReturned?: Nullable<boolean>;
    issueQty?: Nullable<number>;
    listOfIssues?: Nullable<string[]>;
    ordeDate?: Nullable<string>;
    orderQty?: Nullable<number>;
    perfKPIId: string;
    poNo?: Nullable<string>;
    shortfallQty?: Nullable<number>;
    updateBy?: Nullable<string>;
    updateDate?: Nullable<string>;
    vendorId: string;
}

export class UpdateProductQouteInput {
    approved?: Nullable<boolean>;
    approvedBy?: Nullable<string>;
    approvedTimeStamp?: Nullable<string>;
    creationDate?: Nullable<string>;
    deliveryCost?: Nullable<number>;
    endDate?: Nullable<string>;
    leadTime?: Nullable<number>;
    price?: Nullable<number>;
    priority?: Nullable<number>;
    productId: string;
    qoute?: Nullable<string>;
    startDate?: Nullable<string>;
    storeId: string;
    toc?: Nullable<string>;
    updateBy?: Nullable<string>;
    updateDate?: Nullable<string>;
}

export class UpdateQouteInput {
    approvedBy?: Nullable<string>;
    location?: Nullable<string>;
    productQoutes?: Nullable<string>;
    qouteId: string;
    vendorId: string;
}

export class UpdateVendorInput {
    addressLine1?: Nullable<string>;
    addressLine2?: Nullable<string>;
    city?: Nullable<string>;
    country?: Nullable<string>;
    loggedInUser?: Nullable<string>;
    name?: Nullable<string>;
    primaryContactEmail?: Nullable<string>;
    primaryContactName?: Nullable<string>;
    primaryContactPhone?: Nullable<string>;
    state?: Nullable<string>;
    taxNumber?: Nullable<string>;
    vendorId: string;
    zipcode?: Nullable<string>;
}

export abstract class IQuery {
    abstract getNotes(noteId: string): Nullable<Notes> | Promise<Nullable<Notes>>;

    abstract queryNotes(noteId: string, addedBy?: Nullable<string>): Nullable<Notes> | Promise<Nullable<Notes>>;

    abstract getPerformanceKPI(perfKPIId: string, vendorId: string): Nullable<PerformanceKPI> | Promise<Nullable<PerformanceKPI>>;

    abstract getProductQoute(productId: string, storeId: string): Nullable<ProductQoute> | Promise<Nullable<ProductQoute>>;

    abstract getQoute(qouteId: string, vendorId: string): Nullable<Qoute> | Promise<Nullable<Qoute>>;

    abstract getVendor(vendorId: string): Nullable<Vendor> | Promise<Nullable<Vendor>>;

    abstract listNotess(filter?: Nullable<TableNotesFilterInput>, limit?: Nullable<number>, nextToken?: Nullable<string>): Nullable<NotesConnection> | Promise<Nullable<NotesConnection>>;

    abstract listPerformanceKPIs(filter?: Nullable<TablePerformanceKPIFilterInput>, limit?: Nullable<number>, nextToken?: Nullable<string>): Nullable<PerformanceKPIConnection> | Promise<Nullable<PerformanceKPIConnection>>;

    abstract listProductQoutes(filter?: Nullable<TableProductQouteFilterInput>, limit?: Nullable<number>, nextToken?: Nullable<string>): Nullable<ProductQouteConnection> | Promise<Nullable<ProductQouteConnection>>;

    abstract listQoutes(filter?: Nullable<TableQouteFilterInput>, limit?: Nullable<number>, nextToken?: Nullable<string>): Nullable<QouteConnection> | Promise<Nullable<QouteConnection>>;

    abstract listVendors(filter?: Nullable<TableVendorFilterInput>, limit?: Nullable<number>, nextToken?: Nullable<string>): Nullable<VendorConnection> | Promise<Nullable<VendorConnection>>;

    abstract getNotification(notificationId: string): Nullable<Notification> | Promise<Nullable<Notification>>;
}

export abstract class IMutation {
    abstract createNotes(input: CreateNotesInput): Nullable<Notes> | Promise<Nullable<Notes>>;

    abstract createPerformanceKPI(input: CreatePerformanceKPIInput): Nullable<PerformanceKPI> | Promise<Nullable<PerformanceKPI>>;

    abstract createProductQoute(input: CreateProductQouteInput): Nullable<ProductQoute> | Promise<Nullable<ProductQoute>>;

    abstract createQoute(input: CreateQouteInput): Nullable<Qoute> | Promise<Nullable<Qoute>>;

    abstract createVendor(input: CreateVendorInput): Nullable<Vendor> | Promise<Nullable<Vendor>>;

    abstract deleteNotes(input: DeleteNotesInput): Nullable<Notes> | Promise<Nullable<Notes>>;

    abstract deletePerformanceKPI(input: DeletePerformanceKPIInput): Nullable<PerformanceKPI> | Promise<Nullable<PerformanceKPI>>;

    abstract deleteProductQoute(input: DeleteProductQouteInput): Nullable<ProductQoute> | Promise<Nullable<ProductQoute>>;

    abstract deleteQoute(input: DeleteQouteInput): Nullable<Qoute> | Promise<Nullable<Qoute>>;

    abstract deleteVendor(input: DeleteVendorInput): Nullable<Vendor> | Promise<Nullable<Vendor>>;

    abstract updateNotes(input: UpdateNotesInput): Nullable<Notes> | Promise<Nullable<Notes>>;

    abstract updatePerformanceKPI(input: UpdatePerformanceKPIInput): Nullable<PerformanceKPI> | Promise<Nullable<PerformanceKPI>>;

    abstract updateProductQoute(input: UpdateProductQouteInput): Nullable<ProductQoute> | Promise<Nullable<ProductQoute>>;

    abstract updateQoute(input: UpdateQouteInput): Nullable<Qoute> | Promise<Nullable<Qoute>>;

    abstract updateVendor(input: UpdateVendorInput): Nullable<Vendor> | Promise<Nullable<Vendor>>;
}

export class Notes {
    addedBy: string;
    note: string;
    noteId: string;
    creationDate?: Nullable<DateTime>;
    lastUpdatedDate?: Nullable<DateTime>;
}

export class NotesConnection {
    items?: Nullable<Nullable<Notes>[]>;
    nextToken?: Nullable<string>;
}

export class PerformanceKPI {
    deleiveryDate?: Nullable<string>;
    deliveredQty?: Nullable<number>;
    isFullOrderReturned?: Nullable<boolean>;
    issueQty?: Nullable<number>;
    listOfIssues?: Nullable<string[]>;
    ordeDate?: Nullable<string>;
    orderQty?: Nullable<number>;
    perfKPIId: string;
    poNo?: Nullable<string>;
    shortfallQty?: Nullable<number>;
    updateBy?: Nullable<string>;
    vendorId: string;
    creationDate?: Nullable<DateTime>;
    lastUpdatedDate?: Nullable<DateTime>;
}

export class PerformanceKPIConnection {
    items?: Nullable<Nullable<PerformanceKPI>[]>;
    nextToken?: Nullable<string>;
}

export class ProductQoute {
    approved?: Nullable<boolean>;
    approvedBy?: Nullable<string>;
    approvedTimeStamp?: Nullable<string>;
    deliveryCost?: Nullable<number>;
    endDate?: Nullable<string>;
    leadTime?: Nullable<number>;
    price?: Nullable<number>;
    priority?: Nullable<number>;
    productId: string;
    qoute?: Nullable<string>;
    startDate?: Nullable<string>;
    storeId: string;
    toc?: Nullable<string>;
    updateBy?: Nullable<string>;
    creationDate?: Nullable<DateTime>;
    lastUpdatedDate?: Nullable<DateTime>;
}

export class ProductQouteConnection {
    items?: Nullable<Nullable<ProductQoute>[]>;
    nextToken?: Nullable<string>;
}

export class Qoute {
    approvedBy?: Nullable<string>;
    location: string;
    productQoutes: string;
    qouteId: string;
    vendorId: string;
    creationDate?: Nullable<DateTime>;
    lastUpdatedDate?: Nullable<DateTime>;
}

export class QouteConnection {
    items?: Nullable<Nullable<Qoute>[]>;
    nextToken?: Nullable<string>;
}

export class Vendor {
    addressLine1: string;
    addressLine2?: Nullable<string>;
    city: string;
    country: string;
    loggedInUser?: Nullable<string>;
    name: string;
    primaryContactEmail: string;
    primaryContactName: string;
    primaryContactPhone: string;
    state: string;
    taxNumber?: Nullable<string>;
    vendorId: string;
    zipcode: string;
    creationDate?: Nullable<DateTime>;
    lastUpdatedDate?: Nullable<DateTime>;
}

export class VendorConnection {
    items?: Nullable<Nullable<Vendor>[]>;
    nextToken?: Nullable<string>;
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
