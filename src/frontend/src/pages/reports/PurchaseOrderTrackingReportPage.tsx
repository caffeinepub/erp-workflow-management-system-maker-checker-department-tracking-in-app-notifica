import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function PurchaseOrderTrackingReportPage() {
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
        <CardContent>
          <p className="text-sm text-muted-foreground">Report data will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
