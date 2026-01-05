// auth pages
import LoginPage from "./pages/login";
import VerifyPage from "./pages/verify";
import RegisterPage from "./pages/register";
import ResetPasswordPage from "./pages/password/reset";
import ForgetPasswordPage from "./pages/password/forget";
import CheckCodePasswordPage from "./pages/password/check";

export const authRouter = [
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/verify", element: <VerifyPage /> },
  { path: "/forget-password", element: <ForgetPasswordPage /> },
  { path: "/check-password", element: <CheckCodePasswordPage /> },
  { path: "/reset-password", element: <ResetPasswordPage /> },
];
