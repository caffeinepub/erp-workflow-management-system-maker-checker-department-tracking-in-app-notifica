import { useGetCallerUserProfile } from '../../hooks/useCurrentUser';
import { useGetNotifications } from '../../hooks/useQueries';
import LoginButton from '../auth/LoginButton';
import { Bell } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from '@tanstack/react-router';
import { Badge } from '../ui/badge';

export default function TopBar() {
  const { data: profile } = useGetCallerUserProfile();
  const { data: notifications } = useGetNotifications();

  const unreadCount = notifications?.filter(n => !n.isRead).length || 0;

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          Welcome, {profile?.name || 'User'}
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/notifications">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {unreadCount}
              </Badge>
            )}
          </Button>
        </Link>
        <LoginButton />
      </div>
    </header>
  );
}
