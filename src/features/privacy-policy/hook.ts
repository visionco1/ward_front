import { api } from "./api";
import { useTranslation } from "react-i18next";
import { useSuspenseQuery } from "@tanstack/react-query";

export const usePrivacyPolicyhook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useSuspenseQuery({
    queryKey: ["privacy-policy", i18n.language],
    queryFn: api.get,
    select: (res) => res.data,
  });
  return { data, error, isLoading };
};
