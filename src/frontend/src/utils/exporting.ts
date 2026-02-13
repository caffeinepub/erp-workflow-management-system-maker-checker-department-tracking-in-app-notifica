export interface ExportColumn {
  header: string;
  key: string;
}

export interface ExportRow {
  [key: string]: string | number | bigint;
}

/**
 * Validates that there is data to export
 */
function validateExportData(rows: ExportRow[], columns: ExportColumn[]): void {
  if (!rows || rows.length === 0) {
    throw new Error('No data available to export. Please ensure there are records to export.');
  }
  if (!columns || columns.length === 0) {
    throw new Error('No columns defined for export.');
  }
}

/**
 * Convert table data to CSV format
 */
function convertToCSV(columns: ExportColumn[], rows: ExportRow[]): string {
  const headers = columns.map((col) => col.header);
  const csvRows = [headers.join(',')];

  rows.forEach((row) => {
    const values = columns.map((col) => {
      const value = row[col.key];
      let stringValue = '';
      if (typeof value === 'bigint') {
        stringValue = value.toString();
      } else {
        stringValue = String(value ?? '');
      }
      // Escape quotes and wrap in quotes if contains comma or quote
      if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        stringValue = `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    });
    csvRows.push(values.join(','));
  });

  return csvRows.join('\n');
}

/**
 * Download a file with given content
 */
function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export table data to PDF (uses browser print-to-PDF)
 * Creates a printable HTML page and triggers print dialog
 */
export function exportToPDF(
  title: string,
  columns: ExportColumn[],
  rows: ExportRow[],
  filename: string = 'export.pdf'
): void {
  validateExportData(rows, columns);

  // Create a printable HTML document
  const headers = columns.map((col) => `<th>${col.header}</th>`).join('');
  const bodyRows = rows
    .map((row) => {
      const cells = columns
        .map((col) => {
          const value = row[col.key];
          const displayValue = typeof value === 'bigint' ? value.toString() : String(value ?? '');
          return `<td>${displayValue}</td>`;
        })
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { font-size: 24px; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #2980b9; color: white; font-weight: bold; }
          tr:nth-child(even) { background-color: #f2f2f2; }
          @media print {
            body { margin: 0; }
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <table>
          <thead><tr>${headers}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </body>
    </html>
  `;

  // Open in new window and trigger print
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  } else {
    throw new Error('Unable to open print window. Please check your popup blocker settings.');
  }
}

/**
 * Export table data to Excel (CSV format that Excel can open)
 */
export function exportToExcel(
  columns: ExportColumn[],
  rows: ExportRow[],
  filename: string = 'export.xlsx',
  sheetName: string = 'Sheet1'
): void {
  validateExportData(rows, columns);

  // Generate CSV content
  const csvContent = convertToCSV(columns, rows);

  // Change extension to .csv for better compatibility
  const csvFilename = filename.replace(/\.xlsx$/, '.csv');

  // Download as CSV (Excel can open CSV files)
  downloadFile(csvContent, csvFilename, 'text/csv;charset=utf-8;');
}

/**
 * Trigger browser print dialog
 */
export function printTable(): void {
  window.print();
}
