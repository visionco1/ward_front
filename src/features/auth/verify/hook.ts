import { api } from "../common/api";
import { toast } from "react-hot-toast";
import { useAuthUser } from "../common/state";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { appendFormData, catchError } from "@utils/helpers";
import { appendDialCodeFormData } from "../common/helper";

export const useVerifyHook = () => {
  // start hook
  const navigate = useNavigate();
  const { user } = useAuthUser();

  // start state
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    code: "",
    phone: user?.phone,
    dial_code: user?.dial_code,
  });

  // start fetch login on api
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        // create form data
        const formData = new FormData();
        appendFormData(formData, data);
        appendDialCodeFormData(formData, data?.phone);

        // send request
        const response = await api.verify(formData);

        // success message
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

  return { data, user, errors, loading, setData, handleSubmit };
};

export const useResendCodeHook = () => {
  const { user, loading, setLoading } = useAuthUser();

  const [errors, setErrors] = useState<{} | null>();
  const [data] = useState({
    phone: user?.phone,
  });

  const handleSubmit = useCallback(async () => {
    try {
      setErrors(null);
      setLoading(true);

      // create form data
      const formData = new FormData();
      appendFormData(formData, data);
      appendDialCodeFormData(formData, data?.phone);

      // send request
      const response = await api.sendCode(formData);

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
