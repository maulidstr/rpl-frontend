import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

const RoleRoute = ({ children, allowedRoles }) => {
  const { user, hasRole } = useAuthStore();

  // Check if user has required role
  const hasRequiredRole = allowedRoles.some(role => hasRole(role));

  if (!hasRequiredRole) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Anda tidak memiliki akses ke halaman ini.
            <br />
            Role Anda: <strong>{user?.role?.display_name}</strong>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return children;
};

export default RoleRoute;