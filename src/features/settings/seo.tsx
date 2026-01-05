import { getSettingsHook } from "./hooks";
import { HelmetProvider } from "react-helmet-async";
import { SEOHelmet } from "@components/ui/helmet-seo";

export const SEOHelmetProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const data = getSettingsHook((res) => res?.data?.data);
  return (
    <HelmetProvider>
      <SEOHelmet defaultTitle={data?.name}>
        <meta name="description" content={data?.description} />
        <link rel="icon" type="image/x-icon" href={data?.logo} />
      </SEOHelmet>
      {children}
    </HelmetProvider>
  );
};
