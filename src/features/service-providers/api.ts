import { params } from "@helpers";
import { axios } from "@utils/axios";

export const api = {
  all: (
    id: string,
    data: { lat?: number; lng?: number }
  ): Promise<TServiceProvidersApi> => axios.get(params("card/" + id, data)),
};
