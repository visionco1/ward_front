type TServiceProviders = {
  id: string;
  name: string;
  image: string;
  description: string;
  start_at: string;
  expire_at: string;
  price: number;
  old_price: number;
  phone: string;
  tel: string;
  category: string;
  email: string;
  serial_number: string;
  service: {
    id: string;
    name: string;
    description: string;
    image: string;
    address?: string;
    lat?: string;
    long?: string;
    phone?: string;
    branches: {
      id: ID;
      name: string;
      address: string;
      lat: string;
      long: string;
    }[];
  }[];
};

type TServiceProvidersApi = TApi<TServiceProviders>;
