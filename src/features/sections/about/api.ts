import { axios } from "@utils/axios";

export const api = {
  get: (): Promise<TApi<{ content: string }>> => {
    return axios.get("about");
  },
};
