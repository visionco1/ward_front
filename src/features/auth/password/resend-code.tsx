import { useResendCodeHook } from "./hooks";
import { useEffect, useState } from "react";
import { Alerts } from "@components/ui/alert";
import { useTranslation } from "react-i18next";

export const ResendCodePassword = () => {
  const { t } = useTranslation();
  const { errors, handleSubmit } = useResendCodeHook();

  const [time, setTime] = useState(59);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    let timer: number;
    if (time > 0) {
      timer = setTimeout(() => setTime(time - 1), 1000);
    } else {
      setDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [time]);

  const handleResend = () => {
    handleSubmit();
    setDisabled(true);
    setTime(59);
  };

  return (
    <div className="text-center text-sm mt-3">
      <Alerts text={errors} />
      <p className="text-gray-500 font-semibold">{t("don’t receive OTP?")}</p>
      <button
        className={`text-primary font-bold underline hover:scale-105 duration-200 ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        type="button"
        onClick={handleResend}
        disabled={disabled}
      >
        {disabled ? `${t("resend code in")} ${time}s` : t("resend code")}
      </button>
    </div>
  );
};
