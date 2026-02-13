import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn } from '../../utils/exporting';

export default function ProductionProgressReportPage() {
  const exportColumns: ExportColumn[] = [
    { header: 'Production Plan', key: 'planName' },
    { header: 'Stage', key: 'stage' },
    { header: 'Progress', key: 'progress' },
    { header: 'Status', key: 'status' },
  ];

  const exportRows: any[] = [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Production Progress Report</h1>
        <p className="text-muted-foreground mt-1">Monitor production stages and completion rates</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Production Progress</CardTitle>
          <CardDescription>Stage-wise progress and milestone tracking</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Production Progress Report"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="production-progress-report.pdf"
            excelFilename="production-progress-report.xlsx"
          />
          <p className="text-sm text-muted-foreground">
            No production data available yet. This report will display production progress information once production plans are created.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
