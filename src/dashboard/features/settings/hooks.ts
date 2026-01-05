import { api } from "./api";
import { useState } from "react";
import { useFormik } from "formik";
import { appendFormData, catchError, errorsArray } from "@utils/helpers";
import { useQuery } from "@tanstack/react-query";
import { useAuthUser } from "@f/auth/common/state";
import { toastify } from "@components/ui/toastify";

export const useGetProfileHook = () => {
  const { isAuthUser } = useAuthUser();
  const { data, error, isLoading } = useQuery({
    queryKey: ["profile", isAuthUser],
    select: (res) => res.data,
    queryFn: api.getProfile,
  });
  return {
    dataProfile: data,
    errorProfile: error,
    isLoadingProfile: isLoading,
  };
};

export const useUpdateProfileHook = () => {
  const { dataProfile, errorProfile, isLoadingProfile } = useGetProfileHook();

  const [errors, setErrors] = useState<string | string[]>("");
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: dataProfile?.data?.name,
      email: dataProfile?.data?.email,
      phone: dataProfile?.data?.phone,
      address: dataProfile?.data?.address,
      avatar: "",
      password: "",
      old_password: "",
      password_confirmation: "",
    },
    enableReinitialize: !!dataProfile?.data,
    onSubmit: async (values) => {
      const formData = new FormData();
      appendFormData(formData, values);
      setLoading(true);
      try {
        const response = await api.updateProfile(formData);
        if (response?.data?.success) {
          toastify("success", response.data?.message ?? "added success");
        }
      } catch (errors: any) {
        setErrors(errorsArray(errors));
      } finally {
        setLoading(false);
      }
    },
  });

  return {
    formik,
    errors,
    loading,
    dataProfile,
    errorProfile,
    isLoadingProfile,
  };
};
