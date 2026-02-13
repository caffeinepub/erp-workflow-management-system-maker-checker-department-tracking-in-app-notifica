import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function MaterialAvailabilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Material Availability</h1>
        <p className="text-muted-foreground mt-1">Check stock vs BOM requirements</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>BOM vs Stock Comparison</CardTitle>
          <CardDescription>Compare required materials against available stock</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Select a sales order to view material availability</p>
        </CardContent>
      </Card>
    </div>
  );
}
