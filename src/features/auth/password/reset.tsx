import { AuthCard } from "../common/card";
import { AuthForm } from "../common/form";
import { PageLayout } from "@layouts/layout";
import { useTranslation } from "react-i18next";
import { useResetPasswordHook } from "./hooks";
import { Breadcrumb } from "@components/ui/breadcrumb";

export const ResetPassword = () => {
  const { t } = useTranslation();
  const { data, errors, loading, setData, handleSubmit } =
    useResetPasswordHook();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[
          { to: "/login", name: t("login") },
          { name: "Reset Password" },
        ]}
      />

      <AuthCard loading={loading}>
        <div>
          {/* start title */}
          <AuthCard.TitleGroup>
            <AuthCard.Title>{t("reset password")}</AuthCard.Title>
            <AuthCard.Description>
              {t("please enter the new password")}
            </AuthCard.Description>
          </AuthCard.TitleGroup>

          {/* start form */}
          <AuthForm onSubmit={handleSubmit} errors={errors}>
            <AuthForm.InputGroup>
              <AuthForm.Label>
                {t("password")}
                <span className="text-sm text-red-400"></span>
              </AuthForm.Label>
              <AuthForm.Input
                placeholder={t("password placeholder")}
                type="password"
                value={data?.password}
                onChange={(e) =>
                  setData((old) => ({ ...old, password: e.target.value }))
                }
              />
            </AuthForm.InputGroup>

            <AuthForm.InputGroup>
              <AuthForm.Label>{t("confirm password")}</AuthForm.Label>
              <AuthForm.Input
                type="password"
                placeholder={t("password placeholder")}
                value={data?.password_confirmation}
                onChange={(e) =>
                  setData((old) => ({
                    ...old,
                    password_confirmation: e.target.value,
                  }))
                }
              />
            </AuthForm.InputGroup>

            {/* start actions buttons */}
            <AuthForm.Button>{t("confirm")}</AuthForm.Button>
          </AuthForm>
        </div>
      </AuthCard>
    </PageLayout>
  );
};
