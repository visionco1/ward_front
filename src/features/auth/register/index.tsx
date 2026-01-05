import { Link } from "react-router-dom";
import { useRegisterHook } from "./hook";
import { AuthCard } from "../common/card";
import { AuthForm } from "../common/form";
import { PageLayout } from "@layouts/layout";
import { useTranslation } from "react-i18next";
import { Checkbox } from "@components/ui/checkbox";
import { Breadcrumb } from "@components/ui/breadcrumb";

export const Register = () => {
  // start hooks
  const {
    data,
    errors,
    loading,
    areYouAgree,
    setData,
    handleRegister,
    setAreYouAgree,
  } = useRegisterHook();

  const { t } = useTranslation();

  return (
    <PageLayout>
      {/* start breadcrumb */}
      <Breadcrumb
        classNameContainer="!max-w-[1030px]"
        options={[{ name: t("sign up") }]}
      />

      <AuthCard loading={loading}>
        {/* start title */}
        <AuthCard.TitleGroup>
          <AuthCard.Title>{t("sign up")}</AuthCard.Title>
        </AuthCard.TitleGroup>

        {/* start form */}
        <AuthForm onSubmit={handleRegister} errors={errors}>
          <AuthForm.InputGroup>
            <AuthForm.Label>{t("name")}</AuthForm.Label>
            <AuthForm.Input
              placeholder={t("name")}
              value={data?.name}
              onChange={(e) =>
                setData((old) => ({ ...old, name: e?.target?.value }))
              }
            />
          </AuthForm.InputGroup>

          <AuthForm.InputGroup>
            <AuthForm.Label>{t("phone")}</AuthForm.Label>
            <AuthForm.Phone
              defaultCountry="SA"
              placeholder="+96643037411"
              onChange={(e) => setData((old) => ({ ...old, phone: e }))}
            />
          </AuthForm.InputGroup>

          <AuthForm.InputGroup>
            <AuthForm.Label>{t("id number")}</AuthForm.Label>
            <AuthForm.Input
              type="text"
              placeholder={t("id number")}
              value={data?.id_number}
              onChange={(e) =>
                setData((old) => ({ ...old, id_number: e?.target?.value }))
              }
            />
          </AuthForm.InputGroup>

          <AuthForm.InputGroup>
            <AuthForm.Label>{t("password")}</AuthForm.Label>
            <AuthForm.Input
              placeholder={t("password placeholder")}
              type="password"
              value={data?.password}
              onChange={(e) =>
                setData((old) => ({ ...old, password: e?.target?.value }))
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
                  password_confirmation: e?.target?.value,
                }))
              }
            />
          </AuthForm.InputGroup>

          {/* start remember me and forgot password */}
          <div className="text-sm flex gap-1 font-medium">
            <Checkbox
              className="border-gray-300 mt-[2px]"
              onChange={(e) => setAreYouAgree(e.target.checked)}
            />
            <div className="capitalize">
              <span>{t("are you agree")}</span>{" "}
              <Link to="/terms" className="text-primary">
                {t("terms & condition")}
              </Link>
              {` ${t("and")} `}
              <Link to="/privacy-policy" className="text-primary">
                {t("privacy policy")}
              </Link>
              {` ${t("to")} `}
              {t("brand")}
            </div>
          </div>

          {/* start actions buttons */}
          <AuthForm.Button disabled={!areYouAgree}>
            {t("sign up")}
          </AuthForm.Button>
        </AuthForm>
      </AuthCard>
    </PageLayout>
  );
};
