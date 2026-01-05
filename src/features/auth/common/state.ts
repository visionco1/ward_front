import { api } from "./api";
import cookies from "js-cookie";
import { create } from "zustand";
import { toastify } from "@ui/toastify";
import { persist } from "zustand/middleware";

const initData = {
  user: null,
  loading: false,
  isAuthUser: false,
  forgetPasswordData: null,
};

export const useAuthUser = create<TAuthState & TAuthActions>()(
  persist(
    (set, get) => ({
      ...initData,
      setLoading: (loading) => set(() => ({ loading })),
      setUser: (user = null, isAuthUser = false) => {
        if (user?.token) cookies.set("token", user?.token || "");
        set(() => ({ user, isAuthUser }));
      },
      deleteUser: () => {
        cookies.remove("token");
        get().setUser();
      },
      logout: async () => {
        get().setUser();
        let response = await api.logout();
        toastify("success", response?.data?.message);
        get().deleteUser();
        return response;
      },
      setForgetPasswordData: (forgetPasswordData) =>
        set(() => ({ forgetPasswordData })),
    }),
    { name: "auth-user" }
  )
);
