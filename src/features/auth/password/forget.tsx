import { Image } from "@components/ui";
import { AuthCard } from "../common/card";
import { AuthForm } from "../common/form";
import lock from "@assets/img/auth/lock.png";
import { PageLayout } from "@layouts/layout";
import { useTranslation } from "react-i18next";
import { useForgetPasswordHook } from "./hooks";
import { Loading } from "@components/ui/Loading";
import { Breadcrumb } from "@components/ui/breadcrumb";

export const ForgetPassword = () => {
  const { t } = useTranslation();
  const { data, errors, loading, setData, handleSubmit } =
    useForgetPasswordHook();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[
          { to: "/login", name: t("login") },
          { name: t("forget password") },
        ]}
      />

      <AuthCard loading={loading}>
        {loading && <Loading />}
        <div>
          {/* start title */}
          <AuthCard.TitleGroup>
            <AuthCard.Title>{t("forget password")}</AuthCard.Title>
            <AuthCard.Description>
              {t("enter your phone number")}
            </AuthCard.Description>
            <div className="flex justify-center mt-5">
              <Image src={lock} className="max-h-[110px]" />
            </div>
          </AuthCard.TitleGroup>

          {/* start form */}

          <AuthForm onSubmit={handleSubmit} errors={errors}>
            {/* start phone */}
            <AuthForm.InputGroup>
              <AuthForm.Label>{t("phone")}</AuthForm.Label>
              <AuthForm.Phone
                defaultCountry="SA"
                value={data?.phone}
                placeholder="+96643037411"
                onChange={(e) => setData((old) => ({ ...old, phone: e }))}
              />
            </AuthForm.InputGroup>

            {/* start actions buttons */}
            <div className="flex flex-col gap-5 *:w-full mt-6">
              <AuthForm.Button>
                {t("send", { text: t("code") })}
              </AuthForm.Button>
            </div>
          </AuthForm>
        </div>
      </AuthCard>
    </PageLayout>
  );
};
