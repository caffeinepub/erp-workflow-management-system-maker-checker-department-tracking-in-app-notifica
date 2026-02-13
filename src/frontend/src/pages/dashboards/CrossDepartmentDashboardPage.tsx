import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useGetNotifications } from '../../hooks/useQueries';
import { DepartmentRole } from '../../backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { AlertCircle, CheckCircle, Clock, Package } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';

export default function CrossDepartmentDashboardPage() {
  const { profile, isAdmin, hasDepartmentRole } = useCurrentUser();
  const { data: notifications } = useGetNotifications();

  const unreadNotifications = notifications?.filter(n => !n.isRead) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {profile?.name}
        </p>
      </div>

      {unreadNotifications.length > 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>You have {unreadNotifications.length} unread notification{unreadNotifications.length !== 1 ? 's' : ''}</AlertTitle>
          <AlertDescription>
            Check your notifications to stay updated on pending approvals and status changes.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">Awaiting your action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>

        {(hasDepartmentRole(DepartmentRole.Store) || hasDepartmentRole(DepartmentRole.Purchase) || isAdmin) && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Material Shortages</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
              <p className="text-xs text-muted-foreground">Items below threshold</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadNotifications.length}</div>
            <p className="text-xs text-muted-foreground">Unread messages</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks for your role</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {hasDepartmentRole(DepartmentRole.Sales) && (
              <p className="text-sm">• Create new Sales Order</p>
            )}
            {hasDepartmentRole(DepartmentRole.Drawing) && (
              <p className="text-sm">• Upload drawings for pending orders</p>
            )}
            {hasDepartmentRole(DepartmentRole.Store) && (
              <p className="text-sm">• Check material availability</p>
            )}
            {hasDepartmentRole(DepartmentRole.Purchase) && (
              <p className="text-sm">• Review purchase requests</p>
            )}
            {hasDepartmentRole(DepartmentRole.Production) && (
              <p className="text-sm">• Update production progress</p>
            )}
            {!profile?.department && !isAdmin && (
              <p className="text-sm text-muted-foreground">No department assigned yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system updates</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Activity tracking coming soon</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
