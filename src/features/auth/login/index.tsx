import { useLoginHook } from "./hook";
import { Link } from "react-router-dom";
import { AuthCard } from "../common/card";
import { AuthForm } from "../common/form";
import { PageLayout } from "@layouts/layout";
import { useTranslation } from "react-i18next";
import { Button } from "@components/ui/button";
import { Checkbox } from "@components/ui/checkbox";
import { Breadcrumb } from "@components/ui/breadcrumb";

export const Login = () => {
  const { t } = useTranslation();
  const { setData, errors, loading, handleSubmit } = useLoginHook();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[{ name: t("login") }]}
      />

      <AuthCard loading={loading}>
        <div>
          {/* start title */}
          <AuthCard.TitleGroup>
            <AuthCard.Title>{t("sign in to your account")}</AuthCard.Title>
          </AuthCard.TitleGroup>

          {/* start form */}
          <AuthForm onSubmit={handleSubmit} errors={errors}>
            {/* start phone */}
            <AuthForm.InputGroup>
              <AuthForm.Label>{t("phone")}: +9665XXXXXXXX</AuthForm.Label>
              <AuthForm.Phone
                defaultCountry="SA"
                placeholder="+96643037411"
                onChange={(e) => {
                  setData((old) => ({ ...old, phone: e }));
                }}
              />
            </AuthForm.InputGroup>

            {/* start password */}
            <AuthForm.InputGroup>
              <AuthForm.Label>{t("password")}</AuthForm.Label>
              <AuthForm.Input
                type="password"
                placeholder={t("password placeholder")}
                onChange={(e) =>
                  setData((old) => ({ ...old, password: e?.target?.value }))
                }
              />
            </AuthForm.InputGroup>

            {/* start remember me and forgot password */}
            <div className="flex justify-between text-sm">
              <Checkbox label={t("remember me")} className="border-gray-300" />
              <Link to="/forget-password" className="text-red-500 underline">
                {t("forgot Password?")}
              </Link>
            </div>

            {/* start actions buttons */}
            <div className="flex flex-col gap-5 *:w-full">
              <AuthForm.Button>{t("login")}</AuthForm.Button>

              <div className="text-center relative text-xs text-gray-500">
                <span className="bg-gray-300 absolute left-0 right-0 top-2/4 -translate-y-2/4 h-[0.1px] block"></span>
                <span className="relative z-10 bg-white px-2">
                  {t("don’t have account")}
                </span>
              </div>

              <Button
                href="/register"
                className="text-sm uppercase !font-medium"
                outline
              >
                {t("create account")}
              </Button>
            </div>
          </AuthForm>
        </div>
      </AuthCard>
    </PageLayout>
  );
};
