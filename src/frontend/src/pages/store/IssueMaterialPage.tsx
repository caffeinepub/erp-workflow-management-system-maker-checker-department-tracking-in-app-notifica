import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function IssueMaterialPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Issue Material</h1>
        <p className="text-muted-foreground mt-1">Issue materials against sales orders</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Material Issuance</CardTitle>
          <CardDescription>Record material issued for production</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Material issuance form will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
