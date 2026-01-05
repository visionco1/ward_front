import { api } from "./api";
import { useTranslation } from "react-i18next";
import { useSuspenseQuery } from "@tanstack/react-query";

export const useTermsConditionshook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useSuspenseQuery({
    queryFn: async () => {
      // start waiting for test promises
      // await new Promise((resolve) => setTimeout(resolve, 100000));
      return await api.get();
    },
    select: (res) => res?.data,
    queryKey: ["terms-conditions", i18n?.language],
  });
  return { data, error, isLoading };
};
