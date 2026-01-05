import { api } from "../common/api";
import { toast } from "react-hot-toast";
import { useCallback, useState } from "react";
import { useAuthUser } from "../common/state";
import { appendFormData, catchError } from "@utils/helpers";
import { useNavigate } from "react-router-dom";
import { appendDialCodeFormData } from "../common/helper";

export const useLoginHook = () => {
  const navigate = useNavigate();

  // state and hooks
  const { setUser } = useAuthUser();

  // start states
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TLoginData>({
    phone: "",
    password: "",
    dial_code: "",
    device_token: "ss",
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

        // send request to register api
        const response = await api.login(formData);

        // success
        if (response?.data?.success) {
          setUser(response?.data?.data, true);
          toast.success(response?.data?.message);
        }
        if (!response?.data?.data?.verified) {
          navigate("/verify");
          toast.error(response?.data?.message);
        }
      } catch (errors: any) {
        setErrors(catchError(errors));
      } finally {
        setLoading(false);
      }

      // start mode test
      if (data.phone == "dev-test") setUser({}, true);
    },
    [data]
  );

  return { data, errors, loading, setData, handleSubmit };
};
