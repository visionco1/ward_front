import { useFetchSettingsHook } from "@f/settings/hooks";
import { LoadingPage } from "@components/ui/loading-page";
import { createContextHook } from "@components/ui/provider";

export const { Provider: SettingProvider, useContextState: useSettingSite } =
  createContextHook<TSettingState>("SettingSiteProvider", {
    navbar: "default",
  });

export const SettingsSiteProvider = ({ children }: TSettingProps) => {
  const { dataSettings, isLoadingSettings } = useFetchSettingsHook();

  return (
    <SettingProvider value={{ data: dataSettings?.data?.data?.data }}>
      {isLoadingSettings ? <LoadingPage /> : children}
    </SettingProvider>
  );
};

type TSettingProps = { children: React.ReactNode };
type TSettingState = { navbar?: "default" | "white"; data?: TSettings };
