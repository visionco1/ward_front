import { axios } from "@utils/axios";

export const api = {
  all: (): Promise<TApiPagination<TSubscribe[]>> => axios.get("orders"),
};
