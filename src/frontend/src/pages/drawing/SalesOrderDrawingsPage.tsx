import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetDrawings, useUploadDrawing } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Upload } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';

export default function SalesOrderDrawingsPage() {
  const { soNumber } = useParams({ from: '/drawing/$soNumber' });
  const navigate = useNavigate();
  const { data: drawings, isLoading } = useGetDrawings();
  const uploadMutation = useUploadDrawing();
  const [showSuccess, setShowSuccess] = useState(false);

  const soDrawings = drawings?.filter((d) => d.salesOrderNumber === soNumber) || [];

  const handleUpload = () => {
    uploadMutation.mutate(soNumber, {
      onSuccess: () => {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/drawing' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Drawings for SO #{soNumber}</h1>
          <p className="text-muted-foreground mt-1">Manage drawings and versions</p>
        </div>
      </div>

      {showSuccess && <InlineMessage type="success" message="Drawing uploaded successfully!" />}
      {uploadMutation.isError && (
        <InlineMessage type="error" message={getBackendErrorMessage(uploadMutation.error)} />
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Drawing Files</CardTitle>
              <CardDescription>All drawings linked to this sales order</CardDescription>
            </div>
            <Button onClick={handleUpload} disabled={uploadMutation.isPending}>
              <Upload className="mr-2 h-4 w-4" />
              {uploadMutation.isPending ? 'Uploading...' : 'Upload Drawing'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading drawings...</p>
          ) : soDrawings.length === 0 ? (
            <p className="text-sm text-muted-foreground">No drawings uploaded yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Version</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead>Uploaded At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {soDrawings.map((drawing) => (
                  <TableRow key={drawing.id.toString()}>
                    <TableCell>v{drawing.version.toString()}</TableCell>
                    <TableCell>
                      <RecordStatusBadge status={drawing.status} />
                    </TableCell>
                    <TableCell className="font-mono text-xs">{drawing.uploadedBy.toString().slice(0, 8)}...</TableCell>
                    <TableCell>{new Date(Number(drawing.uploadedAt) / 1000000).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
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
