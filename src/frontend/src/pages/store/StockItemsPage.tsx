import { useState } from 'react';
import { useGetStockItems, useAddStockItem } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Plus } from 'lucide-react';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';
import TableExportActions from '../../components/workflow/TableExportActions';
import type { ExportColumn, ExportRow } from '../../utils/exporting';

export default function StockItemsPage() {
  const { data: stockItems, isLoading } = useGetStockItems();
  const addStockMutation = useAddStockItem();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStockMutation.mutate(
      { itemName, quantity: BigInt(quantity), unit },
      {
        onSuccess: () => {
          setIsDialogOpen(false);
          setItemName('');
          setQuantity('');
          setUnit('');
        },
      }
    );
  };

  // Prepare export data
  const exportColumns: ExportColumn[] = [
    { header: 'Item Name', key: 'itemName' },
    { header: 'Quantity', key: 'quantity' },
    { header: 'Unit', key: 'unit' },
    { header: 'Created By', key: 'createdBy' },
    { header: 'Created At', key: 'createdAt' },
  ];

  const exportRows: ExportRow[] =
    stockItems?.map((item) => ({
      itemName: item.itemName,
      quantity: item.quantity,
      unit: item.unit,
      createdBy: item.createdBy.toString().slice(0, 16),
      createdAt: new Date(Number(item.createdAt) / 1000000).toLocaleDateString(),
    })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Stock Items</h1>
          <p className="text-muted-foreground mt-1">Manage inventory and stock levels</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Stock Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Stock Item</DialogTitle>
              <DialogDescription>Enter details for the new stock item</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {addStockMutation.isError && (
                <InlineMessage type="error" message={getBackendErrorMessage(addStockMutation.error)} />
              )}
              <div className="space-y-2">
                <Label htmlFor="itemName">Item Name *</Label>
                <Input
                  id="itemName"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Enter item name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Unit *</Label>
                <Input
                  id="unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="e.g., kg, pcs, m"
                  required
                />
              </div>
              <div className="flex gap-4">
                <Button type="submit" disabled={addStockMutation.isPending}>
                  {addStockMutation.isPending ? 'Adding...' : 'Add Item'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Stock Inventory</CardTitle>
          <CardDescription>Current stock levels and items</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableExportActions
            title="Stock Inventory"
            columns={exportColumns}
            rows={exportRows}
            pdfFilename="stock-items.pdf"
            excelFilename="stock-items.xlsx"
          />
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading stock items...</p>
          ) : !stockItems || stockItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No stock items yet. Add your first item to get started.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stockItems.map((item) => (
                  <TableRow key={item.id.toString()}>
                    <TableCell className="font-medium">{item.itemName}</TableCell>
                    <TableCell>{item.quantity.toString()}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell className="font-mono text-xs">{item.createdBy.toString().slice(0, 8)}...</TableCell>
                    <TableCell>{new Date(Number(item.createdAt) / 1000000).toLocaleDateString()}</TableCell>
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
