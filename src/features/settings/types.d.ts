type TChild = { children: React.ReactNode };
type ClassName = React.HTMLProps<HTMLElement>["className"];
type TApi<T> = {
  data?: T;
  success: boolean;
  message: string;
  errors?: any[];
  status: number;
};

type TSettings = {
  logo: string;
  phone: string;
  email: string;
  latitude: null;
  longitude: null;
  name: string;
  description: string;
  qr_code: string;
  sliders: string[];
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
  snapchat: string;
  address: string;
};
