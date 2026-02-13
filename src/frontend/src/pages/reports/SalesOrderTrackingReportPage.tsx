import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function SalesOrderTrackingReportPage() {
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
        <CardContent>
          <p className="text-sm text-muted-foreground">Report data will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
