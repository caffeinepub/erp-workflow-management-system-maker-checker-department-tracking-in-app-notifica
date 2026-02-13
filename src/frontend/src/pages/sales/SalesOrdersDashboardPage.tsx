import { Link, useNavigate } from '@tanstack/react-router';
import { useGetSalesOrders } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Plus } from 'lucide-react';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';

export default function SalesOrdersDashboardPage() {
  const { data: salesOrders, isLoading } = useGetSalesOrders();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sales Orders</h1>
          <p className="text-muted-foreground mt-1">Manage and track sales orders</p>
        </div>
        <Link to="/sales/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Sales Order
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales Orders List</CardTitle>
          <CardDescription>View and manage all sales orders</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading sales orders...</p>
          ) : !salesOrders || salesOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No sales orders yet. Create your first order to get started.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SO Number</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesOrders.map((order) => (
                  <TableRow key={order.id.toString()}>
                    <TableCell className="font-medium">{order.salesOrderNumber}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                      <RecordStatusBadge status={order.status} />
                    </TableCell>
                    <TableCell>{order.lineItems.length} item(s)</TableCell>
                    <TableCell>{new Date(Number(order.createdAt) / 1000000).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate({ to: '/sales/$id', params: { id: order.id.toString() } })}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
