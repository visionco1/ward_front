import { axios } from "@utils/axios";

export const api = {
  get: (): Promise<TPrivacyApi> => axios.get("terms-conditions"),
};
