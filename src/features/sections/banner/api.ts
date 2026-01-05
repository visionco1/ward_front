import { axios } from "@utils/axios";
export const api = {
  get: async (): Promise<TApi<TBanner[]>> => {
    return axios.get("advertisements");
  },
};
