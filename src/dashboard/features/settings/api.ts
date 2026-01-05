import { axios } from "@utils/axios";

export const api = {
  getProfile: (): Promise<TApi<TUser>> => axios.get("profile"),
  updateProfile: (formData: FormData): Promise<TApi<TUser>> =>
    axios.post("profile", formData),
};
