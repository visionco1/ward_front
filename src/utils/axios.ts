import Cookies from "js-cookie";
import { baseUrl } from "./base-url";
import ax, {
  AxiosError,
  AxiosInstance,
  AxiosResponse as TResponse,
} from "axios";

export const axios: AxiosInstance = ax.create({
  baseURL: baseUrl,
});

export const axiosDev: AxiosInstance = ax.create({
  baseURL: "http://localhost:5000",
});

axios.interceptors.request.use((config) => {
  // start set language
  config.headers["Accept-Language"] = Cookies.get("i18next");
  // start set token
  const token = Cookies.get("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axios.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("auth-user");
      Cookies.remove("token");
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export type AxiosResponse<T = any> = TResponse<T>;
