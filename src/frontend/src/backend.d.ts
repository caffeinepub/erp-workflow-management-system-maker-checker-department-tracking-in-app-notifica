import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface StockItem {
    id: Id;
    createdAt: Time;
    createdBy: Principal;
    unit: string;
    itemName: string;
    quantity: bigint;
}
export type Time = bigint;
export interface AuditLogRecord {
    id: Id;
    action: string;
    entityId: Id;
    timestamp: Time;
    actorPrincipal: Principal;
    entityType: string;
    changes?: string;
}
export interface SalesOrderLineItem {
    itemId: string;
    description: string;
    quantity: bigint;
    price: bigint;
}
export interface SalesOrder {
    id: Id;
    customerName: string;
    status: string;
    lineItems: Array<SalesOrderLineItem>;
    createdAt: Time;
    createdBy: Principal;
    salesOrderNumber: string;
}
export interface BillOfMaterials {
    id: Id;
    status: string;
    bomNumber: string;
    approvedAt?: Time;
    approvedBy?: Principal;
    createdAt: Time;
    createdBy: Principal;
    totalCost: bigint;
    updatedAt?: Time;
    updatedBy?: Principal;
    salesOrderNumber: string;
}
export interface Drawing {
    id: Id;
    status: string;
    file: ExternalBlob;
    version: bigint;
    salesOrderNumber: string;
    uploadedAt: Time;
    uploadedBy: Principal;
}
export interface Notification {
    id: Id;
    user: Principal;
    isRead: boolean;
    message: string;
    timestamp: Time;
}
export type Id = bigint;
export interface UserProfile {
    name: string;
    department?: DepartmentRole;
}
export enum DepartmentRole {
    Sales = "Sales",
    Store = "Store",
    Production = "Production",
    Admin = "Admin",
    Purchase = "Purchase",
    Drawing = "Drawing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addStockItem(itemName: string, quantity: bigint, unit: string): Promise<void>;
    approveBillOfMaterials(itemId: Id): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBillOfMaterials(bomNumber: string, salesOrderNumber: string): Promise<Id>;
    createSalesOrder(salesOrderNumber: string, customerName: string, lineItems: Array<SalesOrderLineItem>): Promise<Id>;
    getAuditLogsByEntity(entityType: string, entityId: Id): Promise<Array<AuditLogRecord>>;
    getBillOfMaterials(): Promise<Array<BillOfMaterials>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDrawings(): Promise<Array<Drawing>>;
    getNotifications(): Promise<Array<Notification>>;
    getSalesOrders(): Promise<Array<SalesOrder>>;
    getStockItems(): Promise<Array<StockItem>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markNotificationAsRead(notificationId: Id): Promise<void>;
    postNotification(user: Principal, message: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitBillOfMaterials(itemId: Id): Promise<void>;
    uploadDrawing(salesOrderNumber: string, file: ExternalBlob): Promise<Id>;
}
