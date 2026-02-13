import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCreateSalesOrder } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import InlineMessage from '../../components/feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';
import type { SalesOrderLineItem } from '../../backend';

interface LineItem {
  itemId: string;
  description: string;
  quantity: string;
  price: string;
}

export default function SalesOrderCreatePage() {
  const navigate = useNavigate();
  const createMutation = useCreateSalesOrder();
  const [customerName, setCustomerName] = useState('');
  const [salesOrderNumber, setSalesOrderNumber] = useState('');
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { itemId: '', description: '', quantity: '', price: '' },
  ]);
  const [validationError, setValidationError] = useState('');

  const addLineItem = () => {
    setLineItems([...lineItems, { itemId: '', description: '', quantity: '', price: '' }]);
  };

  const removeLineItem = (index: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((_, i) => i !== index));
    }
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: string) => {
    const updated = [...lineItems];
    updated[index][field] = value;
    setLineItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!customerName.trim()) {
      setValidationError('Customer name is required');
      return;
    }

    if (!salesOrderNumber.trim()) {
      setValidationError('Sales order number is required');
      return;
    }

    // Validate line items
    const validLineItems = lineItems.filter(
      (item) => item.itemId.trim() && item.description.trim() && item.quantity && item.price
    );

    if (validLineItems.length === 0) {
      setValidationError('At least one complete line item is required');
      return;
    }

    // Convert to backend format
    const backendLineItems: SalesOrderLineItem[] = validLineItems.map((item) => ({
      itemId: item.itemId.trim(),
      description: item.description.trim(),
      quantity: BigInt(item.quantity),
      price: BigInt(item.price),
    }));

    createMutation.mutate(
      {
        salesOrderNumber: salesOrderNumber.trim(),
        customerName: customerName.trim(),
        lineItems: backendLineItems,
      },
      {
        onSuccess: () => {
          navigate({ to: '/sales' });
        },
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/sales' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Create Sales Order</h1>
          <p className="text-muted-foreground mt-1">Enter sales order details with multiple line items</p>
        </div>
      </div>

      {createMutation.isSuccess && (
        <InlineMessage type="success" message="Sales order created successfully! Redirecting..." />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Sales Order Information</CardTitle>
          <CardDescription>Fill in the details for the new sales order</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {validationError && <InlineMessage type="error" message={validationError} />}
            {createMutation.isError && (
              <InlineMessage type="error" message={getBackendErrorMessage(createMutation.error)} />
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salesOrderNumber">Sales Order Number *</Label>
                <Input
                  id="salesOrderNumber"
                  value={salesOrderNumber}
                  onChange={(e) => setSalesOrderNumber(e.target.value)}
                  placeholder="e.g., SO-2026-001"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerName">Customer Name *</Label>
                <Input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Line Items *</Label>
                <Button type="button" variant="outline" size="sm" onClick={addLineItem}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>

              {lineItems.map((item, index) => (
                <Card key={index} className="p-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Item {index + 1}</span>
                      {lineItems.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLineItem(index)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`itemId-${index}`}>Item ID *</Label>
                        <Input
                          id={`itemId-${index}`}
                          value={item.itemId}
                          onChange={(e) => updateLineItem(index, 'itemId', e.target.value)}
                          placeholder="e.g., ITEM-001"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`description-${index}`}>Description *</Label>
                        <Input
                          id={`description-${index}`}
                          value={item.description}
                          onChange={(e) => updateLineItem(index, 'description', e.target.value)}
                          placeholder="Item description"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`quantity-${index}`}>Quantity *</Label>
                        <Input
                          id={`quantity-${index}`}
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(index, 'quantity', e.target.value)}
                          placeholder="0"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`price-${index}`}>Price *</Label>
                        <Input
                          id={`price-${index}`}
                          type="number"
                          min="0"
                          value={item.price}
                          onChange={(e) => updateLineItem(index, 'price', e.target.value)}
                          placeholder="0"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Creating...' : 'Create Sales Order'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: '/sales' })}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
