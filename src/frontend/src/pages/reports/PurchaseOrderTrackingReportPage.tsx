import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn } from '../../utils/exporting';

export default function PurchaseOrderTrackingReportPage() {
  const exportColumns: ExportColumn[] = [
    { header: 'PO Number', key: 'poNumber' },
    { header: 'Supplier', key: 'supplier' },
    { header: 'Status', key: 'status' },
    { header: 'Created At', key: 'createdAt' },
  ];

  const exportRows: any[] = [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Purchase Order Tracking Report</h1>
        <p className="text-muted-foreground mt-1">Track PO status and receiving history</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Orders</CardTitle>
          <CardDescription>PO status, suppliers, and receiving details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Purchase Order Tracking Report"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="purchase-order-tracking-report.pdf"
            excelFilename="purchase-order-tracking-report.xlsx"
          />
          <p className="text-sm text-muted-foreground">
            No purchase order data available yet. This report will display PO tracking information once purchase orders are created.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
