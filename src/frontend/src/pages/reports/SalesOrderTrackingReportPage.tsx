import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { useGetSalesOrders } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn, ExportRow } from '../../utils/exporting';

export default function SalesOrderTrackingReportPage() {
  const { data: salesOrders, isLoading } = useGetSalesOrders();

  const exportColumns: ExportColumn[] = [
    { header: 'SO Number', key: 'soNumber' },
    { header: 'Status', key: 'status' },
    { header: 'Items', key: 'items' },
    { header: 'Created At', key: 'createdAt' },
    { header: 'Created By', key: 'createdBy' },
  ];

  const exportRows: ExportRow[] =
    salesOrders?.map((order) => ({
      soNumber: order.salesOrderNumber,
      status: order.status,
      items: order.lineItems.length,
      createdAt: new Date(Number(order.createdAt) / 1000000).toLocaleDateString(),
      createdBy: order.createdBy.toString().slice(0, 16),
    })) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sales Order Tracking Report</h1>
        <p className="text-muted-foreground mt-1">Comprehensive sales order status and timeline</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales Order Report</CardTitle>
          <CardDescription>Filter and export sales order data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Sales Order Tracking Report"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="sales-order-tracking-report.pdf"
            excelFilename="sales-order-tracking-report.xlsx"
          />
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading report data...</p>
          ) : !salesOrders || salesOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No sales orders available for reporting.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SO Number</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Created By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesOrders.map((order) => (
                  <TableRow key={order.id.toString()}>
                    <TableCell className="font-medium">{order.salesOrderNumber}</TableCell>
                    <TableCell>
                      <RecordStatusBadge status={order.status} />
                    </TableCell>
                    <TableCell>{order.lineItems.length} item(s)</TableCell>
                    <TableCell>{new Date(Number(order.createdAt) / 1000000).toLocaleDateString()}</TableCell>
                    <TableCell className="font-mono text-xs">{order.createdBy.toString().slice(0, 8)}...</TableCell>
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
