import { useTranslation } from "react-i18next";
import { api } from "./api";
import { useQuery } from "@tanstack/react-query";

export const useBannerHook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useQuery({
    queryKey: ["banner", i18n.language],
    queryFn: api.get,
    select: (res) => res?.data,
  });
  return { data, error, isLoading };
};
