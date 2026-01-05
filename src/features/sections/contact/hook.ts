import { toastify } from "@components/ui/toastify";
import { axios } from "@utils/axios";
import { useState } from "react";

export const useFromContacthook = () => {
  const [data, setData] = useState<TContactRequest>({});
  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post<TContactResponse>("contact-us", data);
      if (res.data?.success) {
        toastify("success", res.data?.message);
      }
    } catch (error: any) {
      toastify(
        "error",
        Object.values(error?.response?.data?.errors)?.join("\n")
      );
    }
  };
  return {
    data,
    setData,
    handleSubmit,
  };
};
