import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function UserRoleManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">User Role Management</h1>
        <p className="text-muted-foreground mt-1">Manage user roles and permissions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Roles</CardTitle>
          <CardDescription>Assign and manage department roles for users</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">User role management interface coming soon</p>
        </CardContent>
      </Card>
    </div>
  );
}
