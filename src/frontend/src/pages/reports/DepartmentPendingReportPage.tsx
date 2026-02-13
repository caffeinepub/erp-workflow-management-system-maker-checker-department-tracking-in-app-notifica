import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function DepartmentPendingReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Department Pending Tasks Report</h1>
        <p className="text-muted-foreground mt-1">View pending tasks across all departments</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Tasks</CardTitle>
          <CardDescription>Department-wise pending approvals and actions</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Report data will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
