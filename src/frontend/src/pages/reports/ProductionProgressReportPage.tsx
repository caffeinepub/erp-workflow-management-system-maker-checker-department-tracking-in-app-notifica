import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function ProductionProgressReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Production Progress Report</h1>
        <p className="text-muted-foreground mt-1">Monitor production stages and completion rates</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Production Progress</CardTitle>
          <CardDescription>Stage-wise progress and milestone tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Report data will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
