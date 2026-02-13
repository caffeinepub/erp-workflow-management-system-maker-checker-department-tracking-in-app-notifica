import { Button } from '../ui/button';
import { Printer, FileDown, FileSpreadsheet } from 'lucide-react';
import { exportToPDF, exportToExcel, printTable, ExportColumn, ExportRow } from '../../utils/exporting';
import { useState } from 'react';
import InlineMessage from '../feedback/InlineMessage';

interface TableExportActionsProps {
  title: string;
  columns: ExportColumn[];
  rows: ExportRow[];
  pdfFilename?: string;
  excelFilename?: string;
}

export default function TableExportActions({
  title,
  columns,
  rows,
  pdfFilename = 'export.pdf',
  excelFilename = 'export.csv',
}: TableExportActionsProps) {
  const [error, setError] = useState<string | null>(null);

  const handlePrint = () => {
    try {
      setError(null);
      if (!rows || rows.length === 0) {
        setError('No data available to print. Please ensure there are records to print.');
        return;
      }
      printTable();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to print');
    }
  };

  const handleExportPDF = () => {
    try {
      setError(null);
      exportToPDF(title, columns, rows, pdfFilename);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export PDF');
    }
  };

  const handleExportExcel = () => {
    try {
      setError(null);
      exportToExcel(columns, rows, excelFilename);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV');
    }
  };

  const hasData = rows && rows.length > 0;

  return (
    <div className="space-y-4">
      {error && <InlineMessage type="error" message={error} />}
      {!hasData && (
        <InlineMessage
          type="info"
          message="No data available to export yet. Create some records first."
        />
      )}
      <div className="flex gap-2 flex-wrap">
        <Button onClick={handlePrint} variant="outline" size="sm" disabled={!hasData}>
          <Printer className="mr-2 h-4 w-4" />
          Print
        </Button>
        <Button onClick={handleExportPDF} variant="outline" size="sm" disabled={!hasData}>
          <FileDown className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
        <Button onClick={handleExportExcel} variant="outline" size="sm" disabled={!hasData}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>
    </div>
  );
}
