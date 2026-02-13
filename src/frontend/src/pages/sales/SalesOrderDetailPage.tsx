import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetSalesOrders } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { ArrowLeft } from 'lucide-react';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';

export default function SalesOrderDetailPage() {
  const { id } = useParams({ from: '/sales/$id' });
  const navigate = useNavigate();
  const { data: salesOrders, isLoading } = useGetSalesOrders();

  const order = salesOrders?.find((o) => o.id.toString() === id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading sales order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/sales' })}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sales Order Not Found</h1>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">The requested sales order could not be found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/sales' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sales Order {order.salesOrderNumber}</h1>
          <p className="text-muted-foreground mt-1">View and manage sales order details</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Order Information</CardTitle>
            <RecordStatusBadge status={order.status} />
          </div>
          <CardDescription>Sales order header details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Sales Order Number</p>
              <p className="text-base font-semibold">{order.salesOrderNumber}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Customer Name</p>
              <p className="text-base font-semibold">{order.customerName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created At</p>
              <p className="text-base">{new Date(Number(order.createdAt) / 1000000).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created By</p>
              <p className="text-xs font-mono">{order.createdBy.toString().slice(0, 16)}...</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Line Items</CardTitle>
          <CardDescription>Items included in this sales order</CardDescription>
        </CardHeader>
        <CardContent>
          {order.lineItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No line items</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Quantity</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.lineItems.map((item, index) => {
                  const total = Number(item.quantity) * Number(item.price);
                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.itemId}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell className="text-right">{item.quantity.toString()}</TableCell>
                      <TableCell className="text-right">{item.price.toString()}</TableCell>
                      <TableCell className="text-right font-semibold">{total}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
