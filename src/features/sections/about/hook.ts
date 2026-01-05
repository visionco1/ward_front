import { api } from "./api";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";

export const useFetchAboutHook = () => {
  const { i18n } = useTranslation();
  return useQuery({
    queryKey: ["about", i18n.language],
    queryFn: api.get,
    select: (res) => res.data,
  });
};
