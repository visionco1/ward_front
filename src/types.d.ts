type TChild = { children: React.ReactNode };
type ClassName = React.HTMLProps<HTMLElement>["className"];

type TApi<T = any, D = any> = {
  data: {
    data?: T;
    status: number;
    errors?: any[];
    message: string;
    success: boolean;
  };
  status: number;
  statusText: string;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
  config: InternalAxiosRequestConfig<D>;
  request?: any;
};

type TApiPagination<T> = TApi<{
  data?: T;
  total?: number;
  current_page?: number;
  first_page_url?: string;
  last_page_url?: string;
  last_page?: number;
  links?: {
    url?: string | null;
    label?: string;
    active?: boolean;
  }[];
  path?: string;
  next_page_url?: string;
  prev_page_url?: string;
  per_page?: number;
  from?: number;
  to?: number;
  total?: number;
}>;

type TSettings =
  | {
      logo: string;
      phone: string;
      email: string;
      latitude: null;
      longitude: null;
      name: string;
      description: string;
      qr_code: string;
      sliders: string[];
      partners?: {
        id: ID;
        title: string;
        image: string;
      }[];
      facebook: string;
      twitter: string;
      instagram: string;
      youtube: string;
      snapchat: string;
      address: string;
      [key: string]: string;
    }
  | undefined;

declare module "swiper/css";
declare module "swiper/css/effect-fade";
declare module "swiper/css/pagination";
declare module "swiper/css/navigation";
