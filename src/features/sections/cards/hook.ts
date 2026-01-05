import { api } from "./api";
import { useFormik } from "formik";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthUser } from "@f/auth/common/state";
import { toastify } from "@components/ui/toastify";
import { useTranslation } from "react-i18next";
import { catchError } from "@helpers";
import { useMembersState } from "./add-members";
import { useCallback, useState } from "react";
import { popupWindowInNewTab } from "@hooks/PopupWindowInNewTab";
import i18next from "i18next";
import { useCardsUser } from "./state";

export const useGetCardsHook = () => {
  const { i18n } = useTranslation();
  const { data, error, isLoading } = useQuery({
    queryKey: ["cards", i18n.language],
    queryFn: api.all,
    select: (res) => res.data,
  });
  return { data, error, isLoading };
};

const payments = [
  {
    label: "my fatoorah",
    value: "myfatoorah",
  },
  {
    label: "tamara",
    value: "tamara",
  },
];

export const useSubscribeHook = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthUser } = useAuthUser();
  const { item, setOpenModal } = useCardsUser();

  const formik = useFormik({
    initialValues: {
      coupon_code: "",
      payment_id: payments?.[0]?.value,
    },
    onSubmit: async (values) => {
      if (!isAuthUser) {
        navigate("/login");
        return;
      }
      const popup = popupWindowInNewTab();
      try {
        const data = {
          washer_id: item?.id,
          payment_id: values?.payment_id,
          ...(values.coupon_code ? { coupon_code: values.coupon_code } : ""),
        };

        // start request
        const response = await api.subscribe(data);
        const paymentUrl = response?.data?.data?.payment_url;

        // start handle payment url
        if (popup && paymentUrl) {
          popup.location.href = paymentUrl;
          setOpenModal(false);
        } else if (popup) popup.close();
      } catch (error: any) {
        popup?.close();
        setTimeout(() => {
          toastify("error", catchError(error));
        }, 500);
      }
    },
  });

  return {
    formik,
    payments: payments?.map((e) => ({ ...e, label: t(e?.label as any) })),
  };
};

export const useFormAddTeamMemberHook = () => {
  const { state } = useMembersState();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);

  const queryClient = useQueryClient();

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        setErrors(null);
        setLoading(true);

        const data: TTeamMemberState = {
          ...state,
          members: state?.members?.filter((e) => e.member_id || e.nameofmember),
        };

        // send request to register api
        const res = await api.addTeamMember(data);

        if (res.data.success) {
          toastify("success", res.data.message);
          queryClient.invalidateQueries({
            queryKey: ["order", i18next.language],
          });
        }
      } catch (error) {
        toastify(
          "error",
          Object.values(catchError(error))?.map(
            (e) => (e as any)?.[0] || "" + "\n"
          )
        );
      } finally {
        setLoading(false);
      }
    },
    [state]
  );

  return { errors, loading, handleSubmit };
};
