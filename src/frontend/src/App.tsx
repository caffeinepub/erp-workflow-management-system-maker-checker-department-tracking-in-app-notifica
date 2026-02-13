import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useCurrentUser';
import AppLayout from './components/layout/AppLayout';
import LoginPage from './pages/auth/LoginPage';
import ProfileSetupModal from './components/auth/ProfileSetupModal';
import RequireDepartmentRole from './components/auth/RequireDepartmentRole';
import DashboardPage from './pages/dashboards/CrossDepartmentDashboardPage';
import SalesOrdersDashboardPage from './pages/sales/SalesOrdersDashboardPage';
import SalesOrderCreatePage from './pages/sales/SalesOrderCreatePage';
import SalesOrderDetailPage from './pages/sales/SalesOrderDetailPage';
import DrawingQueuePage from './pages/drawing/DrawingQueuePage';
import SalesOrderDrawingsPage from './pages/drawing/SalesOrderDrawingsPage';
import BomDashboardPage from './pages/bom/BomDashboardPage';
import BomDetailPage from './pages/bom/BomDetailPage';
import StockItemsPage from './pages/store/StockItemsPage';
import MaterialAvailabilityPage from './pages/store/MaterialAvailabilityPage';
import IssueMaterialPage from './pages/store/IssueMaterialPage';
import PurchaseRequestsPage from './pages/purchase/PurchaseRequestsPage';
import PurchaseOrdersPage from './pages/purchase/PurchaseOrdersPage';
import SuppliersPage from './pages/purchase/SuppliersPage';
import ProductionPlansPage from './pages/production/ProductionPlansPage';
import ProductionPlanDetailPage from './pages/production/ProductionPlanDetailPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import UserRoleManagementPage from './pages/admin/UserRoleManagementPage';
import AuditLogPage from './pages/admin/AuditLogPage';
import ReportsIndexPage from './pages/reports/ReportsIndexPage';
import SalesOrderTrackingReportPage from './pages/reports/SalesOrderTrackingReportPage';
import DepartmentPendingReportPage from './pages/reports/DepartmentPendingReportPage';
import MaterialConsumptionReportPage from './pages/reports/MaterialConsumptionReportPage';
import PurchaseOrderTrackingReportPage from './pages/reports/PurchaseOrderTrackingReportPage';
import ProductionProgressReportPage from './pages/reports/ProductionProgressReportPage';
import { DepartmentRole } from './backend';

function RootComponent() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (showProfileSetup) {
    return <ProfileSetupModal />;
  }

  if (profileLoading || !isFetched) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

const rootRoute = createRootRoute({
  component: RootComponent,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const salesOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sales',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Sales}>
      <SalesOrdersDashboardPage />
    </RequireDepartmentRole>
  ),
});

const salesOrderCreateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sales/create',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Sales}>
      <SalesOrderCreatePage />
    </RequireDepartmentRole>
  ),
});

const salesOrderDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sales/$id',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Sales}>
      <SalesOrderDetailPage />
    </RequireDepartmentRole>
  ),
});

const drawingQueueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/drawing',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Drawing}>
      <DrawingQueuePage />
    </RequireDepartmentRole>
  ),
});

const drawingDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/drawing/$soNumber',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Drawing}>
      <SalesOrderDrawingsPage />
    </RequireDepartmentRole>
  ),
});

const bomDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bom',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Production}>
      <BomDashboardPage />
    </RequireDepartmentRole>
  ),
});

const bomDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bom/$id',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Production}>
      <BomDetailPage />
    </RequireDepartmentRole>
  ),
});

const stockItemsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/store',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Store}>
      <StockItemsPage />
    </RequireDepartmentRole>
  ),
});

const materialAvailabilityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/store/availability',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Store}>
      <MaterialAvailabilityPage />
    </RequireDepartmentRole>
  ),
});

const issueMaterialRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/store/issue',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Store}>
      <IssueMaterialPage />
    </RequireDepartmentRole>
  ),
});

const purchaseRequestsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchase/requests',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Purchase}>
      <PurchaseRequestsPage />
    </RequireDepartmentRole>
  ),
});

const purchaseOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchase/orders',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Purchase}>
      <PurchaseOrdersPage />
    </RequireDepartmentRole>
  ),
});

const suppliersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchase/suppliers',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Purchase}>
      <SuppliersPage />
    </RequireDepartmentRole>
  ),
});

const productionPlansRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/production',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Production}>
      <ProductionPlansPage />
    </RequireDepartmentRole>
  ),
});

const productionPlanDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/production/$id',
  component: () => (
    <RequireDepartmentRole role={DepartmentRole.Production}>
      <ProductionPlanDetailPage />
    </RequireDepartmentRole>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/notifications',
  component: NotificationsPage,
});

const userRoleManagementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/users',
  component: UserRoleManagementPage,
});

const auditLogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/audit',
  component: AuditLogPage,
});

const reportsIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports',
  component: ReportsIndexPage,
});

const salesOrderTrackingReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports/sales-tracking',
  component: SalesOrderTrackingReportPage,
});

const departmentPendingReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports/department-pending',
  component: DepartmentPendingReportPage,
});

const materialConsumptionReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports/material-consumption',
  component: MaterialConsumptionReportPage,
});

const purchaseOrderTrackingReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports/po-tracking',
  component: PurchaseOrderTrackingReportPage,
});

const productionProgressReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports/production-progress',
  component: ProductionProgressReportPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  salesOrdersRoute,
  salesOrderCreateRoute,
  salesOrderDetailRoute,
  drawingQueueRoute,
  drawingDetailRoute,
  bomDashboardRoute,
  bomDetailRoute,
  stockItemsRoute,
  materialAvailabilityRoute,
  issueMaterialRoute,
  purchaseRequestsRoute,
  purchaseOrdersRoute,
  suppliersRoute,
  productionPlansRoute,
  productionPlanDetailRoute,
  notificationsRoute,
  userRoleManagementRoute,
  auditLogRoute,
  reportsIndexRoute,
  salesOrderTrackingReportRoute,
  departmentPendingReportRoute,
  materialConsumptionReportRoute,
  purchaseOrderTrackingReportRoute,
  productionProgressReportRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
