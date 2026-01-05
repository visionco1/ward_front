import { axios, AxiosResponse } from "@utils/axios";

export const apiSettings = {
  getSettings: (): Promise<AxiosResponse<TApi<TSettings>>> => {
    return axios.get("app-settings");
  },
};
