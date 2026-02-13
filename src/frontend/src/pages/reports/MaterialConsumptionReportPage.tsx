import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function MaterialConsumptionReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Material Consumption Report</h1>
        <p className="text-muted-foreground mt-1">BOM required vs actual material usage</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Material Consumption</CardTitle>
          <CardDescription>Compare planned vs actual material usage</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Report data will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
