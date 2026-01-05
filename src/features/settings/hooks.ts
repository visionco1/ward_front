import { apiSettings } from "@f/settings/api";
import { useQuery } from "@tanstack/react-query";
import { useCacheQueryData } from "@hooks/useCacheQueryData";
import { useTranslation } from "react-i18next";

export const useFetchSettingsHook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useQuery({
    queryKey: ["settings", i18n?.language],
    queryFn: apiSettings.getSettings,
  });
  return {
    dataSettings: data,
    errorSettings: error,
    isLoadingSettings: isLoading,
  };
};

export const getSettingsHook = <T>(select: (data: TApi<TSettings>) => T) => {
  const { i18n } = useTranslation();
  const data = useCacheQueryData(["settings", i18n?.language], select);
  return data;
};
