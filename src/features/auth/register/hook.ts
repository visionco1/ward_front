import { api } from "../common/api";
import { toast } from "react-hot-toast";
import { useCallback, useState } from "react";
import { useAuthUser } from "../common/state";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { appendFormData } from "@utils/helpers";
import { appendDialCodeFormData } from "../common/helper";

export const useRegisterHook = () => {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const [errors, setErrors] = useState(null);
  const { loading, setLoading, setUser } = useAuthUser();
  const [areYouAgree, setAreYouAgree] = useState(false);
  const [data, setData] = useState<Omit<TUser, "id" | "avatar">>({
    name: "",
    phone: "",
    password: "",
    id_number: "",
    dial_code: "",
    // test_mode: "1",
    device_token: "ss",
    password_confirmation: "",
    preferred_locale: i18n?.language,
  });

  // start fetch login on api
  const handleRegister = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        // create form data
        const formData = new FormData();
        appendFormData(formData, data);
        appendDialCodeFormData(formData, data?.phone);

        // send request to register api
        const response = await api.register(formData);

        // success
        if (response?.data?.success) {
          setUser(response?.data?.data);
          toast.success(response.data.message);
          navigate("/verify");
        }
      } catch (error: any) {
        setErrors(error?.response?.data?.errors);
      } finally {
        setLoading(false);
      }
    },
    [data]
  );

  return {
    data,
    errors,
    loading,
    areYouAgree,
    setData,
    handleRegister,
    setAreYouAgree,
  };
};
