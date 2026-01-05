type TUser = {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  dial_code?: string;
  avatar?: string;
  id_number?: string;
  address?: string;
  password?: string;
  old_password?: string;
  password_confirmation?: string;
  test_mode?: string;
  token?: string;
  device_token?: string;
  preferred_locale?: string;
  phone_verified_at?: string | null;
  email_verified_at?: string | null;
  verified?: boolean;
};

type TAuthState = {
  loading: boolean;
  user: Omit<TUser, "password" | "password_confirmation"> | null;
  isAuthUser?: boolean;
  forgetPasswordData?: { [key: string]: string } | null;
};

type TAuthActions = {
  logout: () => void;
  deleteUser: () => void;
  setUser: (data?: TUser | null, isAuth?: boolean) => void;
  setLoading: (e: boolean) => void;
  setForgetPasswordData: (e: TAuthState["forgetPasswordData"]) => void;
};

type TLoginData = {
  phone?: string;
  password?: string;
  device_token?: string;
  dial_code?: string;
  preferred_locale?: string;
};
