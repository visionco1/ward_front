import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo } from "react";
import { dashboardRouter } from "../router";
import { findInTree } from "@helpers";

export const useDashboardPageDetailsHook = (id?: string) => {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();

  const pages = useMemo(
    () =>
      dashboardRouter.map((e) => ({
        ...e,
        name: t(e.name as any) || e?.name || "",
      })),
    [pathname, i18n.language]
  );

  const page = useMemo(
    () => (id ? findInTree(pages, id) : null),
    [pages, pathname, i18n.language]
  );

  const getPageByName = useCallback(
    (name: string) => {
      return pages.filter((e) => e?.name == name)?.[0] || null;
    },
    [pathname, i18n.language]
  );

  const getPageById = useCallback(
    (id: string) => findInTree(pages, id),
    [pathname, i18n.language]
  );

  const check = useCallback(
    <T, R>(value: T | undefined, callback: (val: T) => R): R | null => {
      return value !== undefined ? callback(value) : null;
    },
    []
  );

  const getPagesById = useCallback(
    <T extends string>(...props: T[]) => {
      return props.reduce((acc, id) => {
        acc[id] = getPageById(id);
        return acc;
      }, {} as Record<T, ReturnType<typeof getPageById>>);
    },
    [pathname, i18n.language]
  );

  return {
    page,
    pages,
    check,
    getPageById,
    getPageByName,
    getPagesById,
  };
};
