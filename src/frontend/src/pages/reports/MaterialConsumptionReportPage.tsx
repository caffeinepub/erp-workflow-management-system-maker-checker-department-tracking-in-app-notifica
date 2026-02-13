import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { useGetStockItems, useGetBillOfMaterials } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn, ExportRow } from '../../utils/exporting';

export default function MaterialConsumptionReportPage() {
  const { data: stockItems, isLoading: stockLoading } = useGetStockItems();
  const { data: boms, isLoading: bomLoading } = useGetBillOfMaterials();

  const isLoading = stockLoading || bomLoading;

  const exportColumns: ExportColumn[] = [
    { header: 'Item Name', key: 'itemName' },
    { header: 'Available Quantity', key: 'availableQty' },
    { header: 'Unit', key: 'unit' },
    { header: 'BOMs Using Item', key: 'bomCount' },
  ];

  const exportRows: ExportRow[] =
    stockItems?.map((item) => ({
      itemName: item.itemName,
      availableQty: item.quantity,
      unit: item.unit,
      bomCount: boms?.length || 0,
    })) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Material Consumption Report</h1>
        <p className="text-muted-foreground mt-1">BOM required vs actual material usage</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Material Consumption</CardTitle>
          <CardDescription>Compare planned vs actual material usage</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Material Consumption Report"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="material-consumption-report.pdf"
            excelFilename="material-consumption-report.xlsx"
          />
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading report data...</p>
          ) : !stockItems || stockItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No stock items available for reporting.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Available Quantity</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>BOMs Using Item</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stockItems.map((item) => (
                  <TableRow key={item.id.toString()}>
                    <TableCell className="font-medium">{item.itemName}</TableCell>
                    <TableCell>{item.quantity.toString()}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>{boms?.length || 0}</TableCell>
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
