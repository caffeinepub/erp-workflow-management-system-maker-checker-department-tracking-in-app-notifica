import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function PurchaseRequestsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Purchase Requests</h1>
        <p className="text-muted-foreground mt-1">Review and process purchase requests</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incoming Requests</CardTitle>
          <CardDescription>Purchase requests from material shortages</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No purchase requests at this time</p>
        </CardContent>
      </Card>
    </div>
  );
}
