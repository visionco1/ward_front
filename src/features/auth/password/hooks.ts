import { api } from "../common/api";
import toast from "react-hot-toast";
import { useAuthUser } from "../common/state";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { appendFormData, catchError } from "@helpers";
import { appendDialCodeFormData } from "../common/helper";

export const useForgetPasswordHook = () => {
  // start hook
  const navigate = useNavigate();
  const { setForgetPasswordData } = useAuthUser();

  // start state
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Pick<TUser, "phone" | "dial_code">>({
    phone: "",
    dial_code: "",
  });

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        // start form data
        const formData = new FormData();
        appendFormData(formData, data);
        appendDialCodeFormData(formData, data?.phone);

        // send request to register api
        const response = await api.forget(formData);

        // success
        if (response?.data?.success) {
          toast.success(response.data.message);
          setForgetPasswordData(data);
          navigate("/check-password");
        }
      } catch (error: any) {
        setErrors(catchError(error));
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
    setData,
    handleSubmit,
  };
};

export const useCheckCodeForgetPasswordHook = () => {
  // start hook
  const navigate = useNavigate();
  const { forgetPasswordData, setForgetPasswordData } = useAuthUser();

  // start state
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    phone: forgetPasswordData?.phone,
    code: "",
  });

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        // start form data
        const formData = new FormData();
        appendFormData(formData, data);

        // send request to register api
        const response = await api.checkCodeforget(formData);

        // success
        if (response?.data?.success) {
          toast.success(response.data.message);
          setForgetPasswordData({
            ...forgetPasswordData,
            reset_token: response?.data?.data?.reset_token,
          });
          navigate("/reset-password");
        }
      } catch (error: any) {
        setErrors(catchError(error));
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
    setData,
    handleSubmit,
  };
};

export const useResetPasswordHook = () => {
  // start hook
  const navigate = useNavigate();
  const { forgetPasswordData } = useAuthUser();

  // start state
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    password: "",
    password_confirmation: "",
    token: forgetPasswordData?.reset_token,
  });

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        // start form data
        const formData = new FormData();
        appendFormData(formData, data);

        // send request to register api
        const response = await api.resetPassword(formData);

        // success
        if (response?.data?.success) {
          toast.success(response.data.message);
          navigate("/login");
        }
      } catch (error: any) {
        setErrors(catchError(error));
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
    setData,
    handleSubmit,
  };
};

export const useResendCodeHook = () => {
  const { forgetPasswordData, loading, setLoading } = useAuthUser();

  const [errors, setErrors] = useState<{} | null>();
  const [data] = useState({
    phone: forgetPasswordData?.phone,
    dail_code: forgetPasswordData,
  });

  const handleSubmit = useCallback(async () => {
    try {
      setErrors(null);
      setLoading(true);

      // create form data
      const formData = new FormData();
      appendFormData(formData, data);

      // send request
      const response = await api.forget(formData);

      // success message
      if (response.data.success) {
        toast.success(response.data.message);
      }
    } catch (error: any) {
      setErrors(error?.response?.data?.errors);
    } finally {
      setLoading(false);
    }
  }, [data]);

  return { errors, loading, handleSubmit };
};
