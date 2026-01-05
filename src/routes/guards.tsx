import { useAuthUser } from "@f/auth/common/state";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export const AuthGuard = () => {
  const location = useLocation();
  const { isAuthUser } = useAuthUser();

  if (!isAuthUser) {
    return <Navigate to="/login" state={{ from: location }} />;
  }

  return <Outlet />;
};

export const GuestGuard = () => {
  const location = useLocation();
  const { isAuthUser } = useAuthUser();

  if (isAuthUser) {
    const redirectTo = location.state?.from?.pathname || "/";
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
