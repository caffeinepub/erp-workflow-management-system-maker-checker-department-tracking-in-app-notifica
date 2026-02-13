import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { DepartmentRole, type UserProfile } from '../../backend';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import InlineMessage from '../feedback/InlineMessage';
import { getBackendErrorMessage } from '../../utils/backendErrorMessage';

export default function ProfileSetupModal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState<DepartmentRole | ''>('');
  const [validationError, setValidationError] = useState('');

  const saveMutation = useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim()) {
      setValidationError('Name is required');
      return;
    }

    if (!department) {
      setValidationError('Department is required');
      return;
    }

    const profile: UserProfile = {
      name: name.trim(),
      department: department as DepartmentRole,
    };

    saveMutation.mutate(profile);
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome! Set up your profile</CardTitle>
          <CardDescription>Please provide your name and department to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {validationError && (
              <InlineMessage type="error" message={validationError} />
            )}
            {saveMutation.isError && (
              <InlineMessage
                type="error"
                message={getBackendErrorMessage(saveMutation.error)}
              />
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Select value={department} onValueChange={(value) => setDepartment(value as DepartmentRole)}>
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select your department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={DepartmentRole.Sales}>Sales</SelectItem>
                  <SelectItem value={DepartmentRole.Drawing}>Drawing</SelectItem>
                  <SelectItem value={DepartmentRole.Store}>Store</SelectItem>
                  <SelectItem value={DepartmentRole.Purchase}>Purchase</SelectItem>
                  <SelectItem value={DepartmentRole.Production}>Production</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={saveMutation.isPending || !name.trim() || !department}>
              {saveMutation.isPending ? 'Saving...' : 'Continue'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
