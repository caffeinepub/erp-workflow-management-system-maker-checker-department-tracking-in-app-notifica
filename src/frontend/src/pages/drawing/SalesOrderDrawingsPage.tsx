import { useState, useRef } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetDrawings, useUploadDrawing } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Upload } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';
import { ExternalBlob } from '../../backend';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

export default function SalesOrderDrawingsPage() {
  const { soNumber } = useParams({ from: '/drawing/$soNumber' });
  const navigate = useNavigate();
  const { data: drawings, isLoading } = useGetDrawings();
  const uploadMutation = useUploadDrawing();
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const soDrawings = drawings?.filter((d) => d.salesOrderNumber === soNumber) || [];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setShowSuccess(false);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      return;
    }

    try {
      // Read file as bytes
      const arrayBuffer = await selectedFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      // Create ExternalBlob with upload progress tracking
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      uploadMutation.mutate(
        { salesOrderNumber: soNumber, file: blob },
        {
          onSuccess: () => {
            setShowSuccess(true);
            setSelectedFile(null);
            setUploadProgress(0);
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
            setTimeout(() => setShowSuccess(false), 3000);
          },
          onError: () => {
            setUploadProgress(0);
          },
        }
      );
    } catch (error) {
      console.error('File read error:', error);
    }
  };

  const handleViewDrawing = (drawing: typeof soDrawings[0]) => {
    const url = drawing.file.getDirectURL();
    window.open(url, '_blank');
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
          <CardTitle>Upload Drawing</CardTitle>
          <CardDescription>Select a drawing file to upload for this sales order</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="drawing-file">Drawing File</Label>
            <Input
              id="drawing-file"
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
            />
            {selectedFile && (
              <p className="text-sm text-muted-foreground">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
              </p>
            )}
          </div>
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
          <Button
            onClick={handleUpload}
            disabled={!selectedFile || uploadMutation.isPending}
          >
            <Upload className="mr-2 h-4 w-4" />
            {uploadMutation.isPending ? 'Uploading...' : 'Upload Drawing'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Drawing Files</CardTitle>
          <CardDescription>All drawings linked to this sales order</CardDescription>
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
                      <Button variant="ghost" size="sm" onClick={() => handleViewDrawing(drawing)}>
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
