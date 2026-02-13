import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ShieldAlert } from 'lucide-react';
import { DepartmentRole } from '../../backend';

interface AccessDeniedScreenProps {
  requiredRole?: DepartmentRole;
  message?: string;
}

export default function AccessDeniedScreen({ requiredRole, message }: AccessDeniedScreenProps) {
  const defaultMessage = requiredRole
    ? `You do not have access to ${requiredRole} actions. Contact an Admin to change your department.`
    : 'You do not have permission to access this page. Contact an Admin.';

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <ShieldAlert className="h-16 w-16 text-destructive" />
          </div>
          <CardTitle>Access Denied</CardTitle>
          <CardDescription>Insufficient Permissions</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground">{message || defaultMessage}</p>
        </CardContent>
      </Card>
    </div>
  );
}
