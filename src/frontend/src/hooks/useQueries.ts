import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { 
  StockItem, 
  BillOfMaterials, 
  Drawing, 
  Notification, 
  AuditLogRecord,
  UserProfile,
  DepartmentRole,
  SalesOrder,
  SalesOrderLineItem
} from '../backend';
import { Principal } from '@dfinity/principal';
import { getBackendErrorMessage } from '../utils/backendErrorMessage';
import { ExternalBlob } from '../backend';

export function useGetStockItems() {
  const { actor, isFetching } = useActor();

  return useQuery<StockItem[]>({
    queryKey: ['stockItems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStockItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddStockItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ itemName, quantity, unit }: { itemName: string; quantity: bigint; unit: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addStockItem(itemName, quantity, unit);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stockItems'] });
    },
    onError: (error) => {
      console.error('Add stock item error:', getBackendErrorMessage(error));
    },
  });
}

export function useGetBillOfMaterials() {
  const { actor, isFetching } = useActor();

  return useQuery<BillOfMaterials[]>({
    queryKey: ['billOfMaterials'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBillOfMaterials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBillOfMaterials() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bomNumber, salesOrderNumber }: { bomNumber: string; salesOrderNumber: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createBillOfMaterials(bomNumber, salesOrderNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['billOfMaterials'] });
    },
  });
}

export function useSubmitBillOfMaterials() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitBillOfMaterials(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['billOfMaterials'] });
    },
  });
}

export function useApproveBillOfMaterials() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.approveBillOfMaterials(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['billOfMaterials'] });
    },
  });
}

export function useGetDrawings() {
  const { actor, isFetching } = useActor();

  return useQuery<Drawing[]>({
    queryKey: ['drawings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDrawings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUploadDrawing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ salesOrderNumber, file }: { salesOrderNumber: string; file: ExternalBlob }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadDrawing(salesOrderNumber, file);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drawings'] });
    },
  });
}

export function useGetNotifications() {
  const { actor, isFetching } = useActor();

  return useQuery<Notification[]>({
    queryKey: ['notifications'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000, // Poll every 30 seconds
  });
}

export function useMarkNotificationAsRead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (notificationId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markNotificationAsRead(notificationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useGetAuditLogsByEntity() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ entityType, entityId }: { entityType: string; entityId: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAuditLogsByEntity(entityType, entityId);
    },
  });
}

// Sales Order hooks
export function useGetSalesOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<SalesOrder[]>({
    queryKey: ['salesOrders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSalesOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateSalesOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      salesOrderNumber,
      customerName,
      lineItems,
    }: {
      salesOrderNumber: string;
      customerName: string;
      lineItems: SalesOrderLineItem[];
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createSalesOrder(salesOrderNumber, customerName, lineItems);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['salesOrders'] });
    },
    onError: (error) => {
      console.error('Create sales order error:', getBackendErrorMessage(error));
    },
  });
}
