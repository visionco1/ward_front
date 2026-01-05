import { useTranslation } from "react-i18next";
import { api } from "./api";
import { useQuery } from "@tanstack/react-query";

export const useGetOrdersHook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useQuery({
    queryKey: ["order", i18n.language],
    queryFn: api.all,
    select: (res) => res?.data,
  });
  return {
    data,
    error,
    isLoading,
  };
};
