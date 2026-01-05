import { api } from "./api";
import i18next from "i18next";
import { useState } from "react";
import { useFormik } from "formik";
import { catchError } from "@helpers";
import { toastify } from "@components/ui/toastify";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetRatesHook = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["rates", i18next?.language],
    queryFn: api.all,
    select: (res) => res.data,
  });
  return { data, error, isLoading };
};

export const useFormRateHook = () => {
  const queryClient = useQueryClient();
  const formik = useFormik({
    initialValues: {
      value: 4,
      comment: "",
      washer_id: 1,
    },
    onSubmit: async (values) => {
      try {
        const res = await api.send(values);
        if (res.data.success) {
          toastify("success", res.data.message);
          queryClient.invalidateQueries({
            queryKey: ["rates", i18next?.language],
          });
        }
      } catch (error) {
        toastify("error", catchError(error));
      }
    },
  });

  return { formik };
};

export const useCardRateHook = () => {
  const [rate, setRate] = useState(0);
  return { rate, setRate };
};
