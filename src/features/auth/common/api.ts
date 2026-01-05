import { axios } from "@utils/axios";

export const api = {
  register: async (formData: FormData): Promise<TApi<TUser>> =>
    axios.post("register", formData),

  login: async (formData: FormData): Promise<TApi<TUser & { token: string }>> =>
    axios.post("login", formData),

  logout: async (): Promise<TApi<any>> => axios.post("logout"),

  verify: async (formData: FormData): Promise<TApi<any>> =>
    axios.post("verification/verify", formData),

  sendCode: async (formData: FormData): Promise<TApi<any>> =>
    axios.post("verification/send", formData),

  forget: async (data: FormData): Promise<TApi<any>> =>
    axios.post("password/forget", data),
  checkCodeforget: async (data: FormData): Promise<TApi<any>> =>
    axios.post("password/code", data),
  resetPassword: async (data: FormData): Promise<TApi<any>> =>
    axios.post("password/reset", data),
};
