import { ReactNode } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { DepartmentRole } from '../../backend';
import AccessDeniedScreen from './AccessDeniedScreen';

interface RequireDepartmentRoleProps {
  role: DepartmentRole;
  children: ReactNode;
}

export default function RequireDepartmentRole({ role, children }: RequireDepartmentRoleProps) {
  const { isAdmin, hasDepartmentRole } = useCurrentUser();

  if (isAdmin || hasDepartmentRole(role)) {
    return <>{children}</>;
  }

  return <AccessDeniedScreen requiredRole={role} />;
}
