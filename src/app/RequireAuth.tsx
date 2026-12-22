import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '@/store/StoreContext';
import { paths } from './paths';

/** Sends guests to login, then back to the page they asked for. */
export const RequireAuth: React.FC = () => {
  const { isAuthenticated } = useStore();
  const location = useLocation();
  if (isAuthenticated) return <Outlet />;
  return (
    <Navigate to={paths.login} replace state={{ from: location.pathname + location.search }} />
  );
};
