import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetBillOfMaterials, useSubmitBillOfMaterials, useApproveBillOfMaterials } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';

export default function BomDetailPage() {
  const { id } = useParams({ from: '/bom/$id' });
  const navigate = useNavigate();
  const { data: boms, isLoading } = useGetBillOfMaterials();
  const submitMutation = useSubmitBillOfMaterials();
  const approveMutation = useApproveBillOfMaterials();
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const bom = boms?.find((b) => b.id.toString() === id);

  const handleSubmit = () => {
    if (!bom) return;
    submitMutation.mutate(bom.id, {
      onSuccess: () => {
        setSuccessMessage('BOM submitted successfully!');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      },
    });
  };

  const handleApprove = () => {
    if (!bom) return;
    approveMutation.mutate(bom.id, {
      onSuccess: () => {
        setSuccessMessage('BOM approved successfully!');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <p className="text-sm text-muted-foreground">Loading BOM details...</p>
      </div>
    );
  }

  if (!bom) {
    return (
      <div className="space-y-6">
        <InlineMessage type="error" message="BOM not found" />
        <Button onClick={() => navigate({ to: '/bom' })}>Back to BOM List</Button>
      </div>
    );
  }

  const canSubmit = bom.status === 'Created';
  const canApprove = bom.status === 'Submitted';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/bom' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">BOM #{bom.bomNumber}</h1>
          <p className="text-muted-foreground mt-1">View and manage BOM details</p>
        </div>
      </div>

      {showSuccess && <InlineMessage type="success" message={successMessage} />}
      {submitMutation.isError && (
        <InlineMessage type="error" message={getBackendErrorMessage(submitMutation.error)} />
      )}
      {approveMutation.isError && (
        <InlineMessage type="error" message={getBackendErrorMessage(approveMutation.error)} />
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>BOM Details</CardTitle>
            <RecordStatusBadge status={bom.status} />
          </div>
          <CardDescription>Bill of materials information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">BOM Number</p>
              <p className="text-base font-semibold">{bom.bomNumber}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Sales Order</p>
              <p className="text-base font-semibold">{bom.salesOrderNumber}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Cost</p>
              <p className="text-base font-semibold">{bom.totalCost.toString()}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created By</p>
              <p className="text-xs font-mono">{bom.createdBy.toString().slice(0, 16)}...</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created At</p>
              <p className="text-base">{new Date(Number(bom.createdAt) / 1000000).toLocaleString()}</p>
            </div>
            {bom.approvedBy && (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Approved By</p>
                  <p className="text-xs font-mono">{bom.approvedBy.toString().slice(0, 16)}...</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Approved At</p>
                  <p className="text-base">
                    {bom.approvedAt ? new Date(Number(bom.approvedAt) / 1000000).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="flex gap-4 pt-4 border-t">
            {canSubmit && (
              <Button onClick={handleSubmit} disabled={submitMutation.isPending}>
                <Send className="mr-2 h-4 w-4" />
                {submitMutation.isPending ? 'Submitting...' : 'Submit for Approval'}
              </Button>
            )}
            {canApprove && (
              <Button onClick={handleApprove} disabled={approveMutation.isPending}>
                <CheckCircle className="mr-2 h-4 w-4" />
                {approveMutation.isPending ? 'Approving...' : 'Approve BOM'}
              </Button>
            )}
            {!canSubmit && !canApprove && (
              <p className="text-sm text-muted-foreground">
                No actions available for BOM in {bom.status} status.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
