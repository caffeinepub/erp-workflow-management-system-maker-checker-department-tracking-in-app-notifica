import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { useGetBillOfMaterials } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import RecordStatusBadge from '../../components/workflow/RecordStatusBadge';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn, ExportRow } from '../../utils/exporting';

export default function DepartmentPendingReportPage() {
  const { data: boms, isLoading } = useGetBillOfMaterials();

  const pendingBoms = boms?.filter((bom) => bom.status === 'Submitted' || bom.status === 'Created') || [];

  const exportColumns: ExportColumn[] = [
    { header: 'BOM Number', key: 'bomNumber' },
    { header: 'Sales Order', key: 'salesOrderNumber' },
    { header: 'Status', key: 'status' },
    { header: 'Created At', key: 'createdAt' },
  ];

  const exportRows: ExportRow[] = pendingBoms.map((bom) => ({
    bomNumber: bom.bomNumber,
    salesOrderNumber: bom.salesOrderNumber,
    status: bom.status,
    createdAt: new Date(Number(bom.createdAt) / 1000000).toLocaleDateString(),
  }));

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
        <CardContent className="space-y-4">
          <TableExportActions
            title="Department Pending Tasks Report"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="department-pending-report.pdf"
            excelFilename="department-pending-report.xlsx"
          />
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading report data...</p>
          ) : pendingBoms.length === 0 ? (
            <p className="text-sm text-muted-foreground">No pending tasks at this time.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>BOM Number</TableHead>
                  <TableHead>Sales Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingBoms.map((bom) => (
                  <TableRow key={bom.id.toString()}>
                    <TableCell className="font-medium">{bom.bomNumber}</TableCell>
                    <TableCell>{bom.salesOrderNumber}</TableCell>
                    <TableCell>
                      <RecordStatusBadge status={bom.status} />
                    </TableCell>
                    <TableCell>{new Date(Number(bom.createdAt) / 1000000).toLocaleDateString()}</TableCell>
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
