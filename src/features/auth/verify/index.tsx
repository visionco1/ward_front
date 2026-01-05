import { useVerifyHook } from "./hook";
import { Image } from "@components/ui";
import { AuthCard } from "../common/card";
import { AuthForm } from "../common/form";
import { ResendCode } from "./resend-code";
import { PageLayout } from "@layouts/layout";
import lock from "@assets/img/auth/lock.png";
import { useTranslation } from "react-i18next";
import { Breadcrumb } from "@components/ui/breadcrumb";

export const Verify = () => {
  const { t } = useTranslation();
  const { user, errors, loading, setData, handleSubmit } = useVerifyHook();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[
          { name: t("sign up"), to: "/register" },
          { name: t("verify") + " " + t("phone") },
        ]}
      />

      <AuthCard loading={loading}>
        <div>
          {/* start title */}
          <AuthCard.TitleGroup>
            <AuthCard.Title>{t("send OTP")}</AuthCard.Title>
            <AuthCard.Description>
              {t("please Enter code", { count: 4 })}
            </AuthCard.Description>
            <AuthCard.Description>+{user?.phone}</AuthCard.Description>
            <div className="flex justify-center mt-5">
              <Image src={lock} className="max-h-[110px]" />
            </div>
          </AuthCard.TitleGroup>

          {/* start form */}
          <AuthForm onSubmit={handleSubmit} errors={errors}>
            <AuthForm.InputGroup>
              <AuthForm.Input
                placeholder={t("enter verification code")}
                onChange={(e) =>
                  setData((old) => ({ ...old, code: e?.target?.value }))
                }
              />
            </AuthForm.InputGroup>

            {/* start actions buttons */}
            <AuthForm.Button>{t("verify")}</AuthForm.Button>

            {/* start resend code */}
            <ResendCode />
          </AuthForm>
        </div>
      </AuthCard>
    </PageLayout>
  );
};
