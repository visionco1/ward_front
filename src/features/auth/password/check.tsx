import { Image } from "@components/ui";
import { AuthForm } from "../common/form";
import { AuthCard } from "../common/card";
import { PageLayout } from "@layouts/layout";
import { useTranslation } from "react-i18next";
import { Breadcrumb } from "@components/ui/breadcrumb";
import { useCheckCodeForgetPasswordHook } from "./hooks";
import lock from "@assets/img/auth/lock.png";
import { ResendCodePassword } from "./resend-code";

export const CheckCodePassword = () => {
  const { t } = useTranslation();
  const { data, errors, loading, setData, handleSubmit } =
    useCheckCodeForgetPasswordHook();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[
          { to: "/login", name: t("login") },
          { name: t("check code password") },
        ]}
      />

      <AuthCard loading={loading}>
        <div>
          {/* start title */}
          <AuthCard.TitleGroup>
            <AuthCard.Title>{t("check code password")}</AuthCard.Title>
            <AuthCard.Description>{t("enter your code.")}</AuthCard.Description>
            <div className="flex justify-center mt-5">
              <Image src={lock} className="max-h-[110px]" />
            </div>
          </AuthCard.TitleGroup>

          {/* start form */}
          <AuthForm onSubmit={handleSubmit} errors={errors}>
            <AuthForm.InputGroup>
              <AuthForm.Label>{t("code")}</AuthForm.Label>
              <AuthForm.Input
                value={data?.code}
                onChange={(e) =>
                  setData((old) => ({ ...old, code: e.target.value }))
                }
              />
            </AuthForm.InputGroup>

            {/* start actions buttons */}
            <div className="flex flex-col gap-5 *:w-full mt-6">
              <AuthForm.Button>{t("confirm")}</AuthForm.Button>
              <ResendCodePassword />
            </div>
          </AuthForm>
        </div>
      </AuthCard>
    </PageLayout>
  );
};
