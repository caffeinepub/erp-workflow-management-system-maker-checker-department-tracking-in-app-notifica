import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetBillOfMaterials, useCreateBillOfMaterials } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Plus } from 'lucide-react';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn, ExportRow } from '../../utils/exporting';

export default function BomDashboardPage() {
  const { data: boms, isLoading } = useGetBillOfMaterials();
  const createMutation = useCreateBillOfMaterials();
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [bomNumber, setBomNumber] = useState('');
  const [salesOrderNumber, setSalesOrderNumber] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(
      { bomNumber, salesOrderNumber },
      {
        onSuccess: () => {
          setIsDialogOpen(false);
          setBomNumber('');
          setSalesOrderNumber('');
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
        },
      }
    );
  };

  // Prepare export data
  const exportColumns: ExportColumn[] = [
    { header: 'BOM Number', key: 'bomNumber' },
    { header: 'Sales Order', key: 'salesOrderNumber' },
    { header: 'Status', key: 'status' },
    { header: 'Created By', key: 'createdBy' },
    { header: 'Created At', key: 'createdAt' },
  ];

  const exportRows: ExportRow[] =
    boms?.map((bom) => ({
      bomNumber: bom.bomNumber,
      salesOrderNumber: bom.salesOrderNumber,
      status: bom.status,
      createdBy: bom.createdBy.toString().slice(0, 16),
      createdAt: new Date(Number(bom.createdAt) / 1000000).toLocaleDateString(),
    })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bill of Materials</h1>
          <p className="text-muted-foreground mt-1">Manage BOMs for sales orders</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create BOM
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Bill of Materials</DialogTitle>
              <DialogDescription>Enter details for the new BOM</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {createMutation.isError && (
                <InlineMessage type="error" message={getBackendErrorMessage(createMutation.error)} />
              )}
              <div className="space-y-2">
                <Label htmlFor="bomNumber">BOM Number *</Label>
                <Input
                  id="bomNumber"
                  value={bomNumber}
                  onChange={(e) => setBomNumber(e.target.value)}
                  placeholder="e.g., BOM-001"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salesOrderNumber">Sales Order Number *</Label>
                <Input
                  id="salesOrderNumber"
                  value={salesOrderNumber}
                  onChange={(e) => setSalesOrderNumber(e.target.value)}
                  placeholder="e.g., SO-001"
                  required
                />
              </div>
              <div className="flex gap-4">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Creating...' : 'Create BOM'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {showSuccess && <InlineMessage type="success" message="BOM created successfully!" />}

      <Card>
        <CardHeader>
          <CardTitle>BOM List</CardTitle>
          <CardDescription>All bill of materials records</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Bill of Materials"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="bom-list.pdf"
            excelFilename="bom-list.xlsx"
          />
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
