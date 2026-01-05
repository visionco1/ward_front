import { axios } from "@utils/axios";

export const api = {
  all: async (): Promise<TApi<TRateResponse[]>> => axios.get("rates/all"),
  send: async (data: TRateRequest): Promise<TApi<TRateResponse>> =>
    axios.post("rates", data),
};
