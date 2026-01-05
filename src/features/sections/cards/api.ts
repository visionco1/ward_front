import { axios } from "@utils/axios";

export const api = {
  all: (): Promise<TApi<TCard[]>> => {
    return axios.get("cards");
  },
  subscribe: (data: TSubscribeRequest): Promise<TApi<TSubscribeResponse>> => {
    return axios.post("orders", data);
  },
  addTeamMember: (data: TTeamMemberState): Promise<TApi<any>> => {
    return axios.post("washermember", data);
  },
};
