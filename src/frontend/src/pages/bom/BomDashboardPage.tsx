import { useNavigate } from '@tanstack/react-router';
import { useGetBillOfMaterials } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import { Button } from '../../components/ui/button';

export default function BomDashboardPage() {
  const { data: boms, isLoading } = useGetBillOfMaterials();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bill of Materials</h1>
          <p className="text-muted-foreground mt-1">Manage BOMs for sales orders</p>
        </div>
        <Button>Create BOM</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>BOM List</CardTitle>
          <CardDescription>All bill of materials records</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading BOMs...</p>
          ) : !boms || boms.length === 0 ? (
            <p className="text-sm text-muted-foreground">No BOMs created yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>BOM Number</TableHead>
                  <TableHead>Sales Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {boms.map((bom) => (
                  <TableRow key={bom.id.toString()}>
                    <TableCell className="font-medium">{bom.bomNumber}</TableCell>
                    <TableCell>{bom.salesOrderNumber}</TableCell>
                    <TableCell>
                      <RecordStatusBadge status={bom.status} />
                    </TableCell>
                    <TableCell className="font-mono text-xs">{bom.createdBy.toString().slice(0, 8)}...</TableCell>
                    <TableCell>{new Date(Number(bom.createdAt) / 1000000).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate({ to: '/bom/$id', params: { id: bom.id.toString() } })}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
