import { useNavigate } from '@tanstack/react-router';
import { useGetSalesOrders } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';

export default function DrawingQueuePage() {
  const navigate = useNavigate();
  const { data: salesOrders, isLoading } = useGetSalesOrders();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Drawing Queue</h1>
        <p className="text-muted-foreground mt-1">Sales orders requiring drawings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Drawing Requests</CardTitle>
          <CardDescription>Sales orders that need drawing uploads</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading queue...</p>
          ) : !salesOrders || salesOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No sales orders in the queue</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SO Number</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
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
                    <TableCell>{new Date(Number(order.createdAt) / 1000000).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          navigate({ to: '/drawing/$soNumber', params: { soNumber: order.salesOrderNumber } })
                        }
                      >
                        Manage Drawings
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
