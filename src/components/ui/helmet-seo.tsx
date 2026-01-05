import { getI18n } from "react-i18next";
import { useEffect, useState } from "react";
import { Helmet, HelmetProps } from "react-helmet-async";

export const SEOHelmet = ({
  title,
  children,
  defaultTitle,
  ...props
}: HelmetProps & { children?: React.ReactNode }) => {
  const { finalTitle } = useSEOHelmet({ title, defaultTitle, ...props });
  return (
    <Helmet title={finalTitle} {...props}>
      {children}
    </Helmet>
  );
};

const useSEOHelmet = (props?: HelmetProps) => {
  const [finalTitle, setFinalTitle] = useState("");

  // start save default title in local storage
  useEffect(() => {
    if (props?.defaultTitle) {
      setFinalTitle(props?.defaultTitle);
      localStorage.setItem("helmet-default-title", props?.defaultTitle || "");
    }
  }, [props?.defaultTitle]);

  // start handle sub title
  useEffect(() => {
    let mainTitle = localStorage?.getItem("helmet-default-title");
    let title = getI18n().t(props?.title as any);
    if (title) {
      if (mainTitle) setFinalTitle(`${mainTitle} | ${title}`);
      else setFinalTitle(title);
    }
    return () => {
      setFinalTitle(mainTitle || "");
    };
  }, [props?.title]);

  return {
    finalTitle,
  };
};
