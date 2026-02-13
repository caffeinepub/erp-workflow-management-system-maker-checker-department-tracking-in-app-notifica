import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft } from 'lucide-react';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';

export default function BomDetailPage() {
  const { id } = useParams({ from: '/bom/$id' });
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/bom' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">BOM #{id}</h1>
          <p className="text-muted-foreground mt-1">View and manage BOM details</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>BOM Details</CardTitle>
            <RecordStatusBadge status="Draft" />
          </div>
          <CardDescription>Bill of materials information</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">BOM line items and details will be displayed here</p>
        </CardContent>
      </Card>
    </div>
  );
}
