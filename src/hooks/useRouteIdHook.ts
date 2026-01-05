import { useMatches } from "react-router-dom";
export const useRouteId = () => {
  const matches = useMatches();
  const activeRouteId = matches[matches.length - 1]?.id;
  return activeRouteId;
};
