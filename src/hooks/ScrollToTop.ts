import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ResetScrollOnRouterChange = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!pathname.includes("#")) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};
