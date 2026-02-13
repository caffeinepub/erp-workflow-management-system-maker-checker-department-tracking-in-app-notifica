import { Link } from '@tanstack/react-router';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { DepartmentRole } from '../../backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { FileText, Users, Package, ShoppingBag, Factory } from 'lucide-react';

export default function ReportsIndexPage() {
  const { isAdmin, hasDepartmentRole } = useCurrentUser();

  const reports = [
    {
      path: '/reports/sales-tracking',
      title: 'Sales Order Tracking',
      description: 'Track sales orders by status and timeline',
      icon: FileText,
      show: hasDepartmentRole(DepartmentRole.Sales) || isAdmin,
    },
    {
      path: '/reports/department-pending',
      title: 'Department Pending Tasks',
      description: 'View pending tasks by department',
      icon: Users,
      show: true,
    },
    {
      path: '/reports/material-consumption',
      title: 'Material Consumption',
      description: 'BOM vs actual material usage',
      icon: Package,
      show: hasDepartmentRole(DepartmentRole.Store) || isAdmin,
    },
    {
      path: '/reports/po-tracking',
      title: 'Purchase Order Tracking',
      description: 'Track PO status and receiving',
      icon: ShoppingBag,
      show: hasDepartmentRole(DepartmentRole.Purchase) || isAdmin,
    },
    {
      path: '/reports/production-progress',
      title: 'Production Progress',
      description: 'Monitor production stages and completion',
      icon: Factory,
      show: hasDepartmentRole(DepartmentRole.Production) || isAdmin,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground mt-1">Access system reports and analytics</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.filter(r => r.show).map((report) => {
          const Icon = report.icon;
          return (
            <Link key={report.path} to={report.path}>
              <Card className="hover:bg-accent transition-colors cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                  </div>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
