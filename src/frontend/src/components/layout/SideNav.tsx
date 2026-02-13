import { Link, useRouterState } from '@tanstack/react-router';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { DepartmentRole } from '../../backend';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Pencil, 
  FileText, 
  Package, 
  ShoppingBag, 
  Factory,
  Bell,
  Users,
  FileSearch,
  BarChart3
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Separator } from '../ui/separator';

export default function SideNav() {
  const { isAdmin, hasDepartmentRole } = useCurrentUser();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, show: true },
    { path: '/sales', label: 'Sales Orders', icon: ShoppingCart, show: hasDepartmentRole(DepartmentRole.Sales) },
    { path: '/drawing', label: 'Drawings', icon: Pencil, show: hasDepartmentRole(DepartmentRole.Drawing) },
    { path: '/bom', label: 'BOM', icon: FileText, show: hasDepartmentRole(DepartmentRole.Production) || hasDepartmentRole(DepartmentRole.Drawing) },
    { path: '/store', label: 'Store', icon: Package, show: hasDepartmentRole(DepartmentRole.Store) },
    { path: '/purchase/requests', label: 'Purchase', icon: ShoppingBag, show: hasDepartmentRole(DepartmentRole.Purchase) },
    { path: '/production', label: 'Production', icon: Factory, show: hasDepartmentRole(DepartmentRole.Production) },
    { path: '/notifications', label: 'Notifications', icon: Bell, show: true },
    { path: '/reports', label: 'Reports', icon: BarChart3, show: true },
  ];

  const adminItems = [
    { path: '/admin/users', label: 'User Management', icon: Users },
    { path: '/admin/audit', label: 'Audit Log', icon: FileSearch },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-foreground">ERP System</h1>
      </div>
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.filter(item => item.show).map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
        {isAdmin && (
          <>
            <Separator className="my-4" />
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Admin</div>
            {adminItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </>
        )}
      </nav>
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
