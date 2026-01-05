import { Image } from "@components/ui";
import { Avatar } from "@components/ui/avatar";
import { SaveButtonSettings } from "./save-button";
import { Input, InputGroup, PasswordInput } from "@components/ui/input";

import { t } from "i18next";
import photo from "@assets/img/user.jpg";
import { Alerts } from "@components/ui/alert";
import { useUpdateProfileHook } from "./hooks";
import { Loading } from "@components/ui/Loading";

export const AccountFormSettings = () => {
  const { formik, errors, loading, errorProfile, isLoadingProfile } =
    useUpdateProfileHook();

  return (
    <form className="relative" onSubmit={formik.handleSubmit}>
      {(isLoadingProfile || loading) && <Loading />}
      {(errorProfile || errors) && <Alerts text={errorProfile || errors} />}
      <div className="p-2 grid gap-6 lg:grid-cols-[auto_1fr]">
        {/* start photo */}
        <Avatar className="w-44 h-44 mx-auto">
          <Image src={photo} />
        </Avatar>

        {/* start all input */}
        <div>
          {/* start name */}
          <InputGroup>
            <label htmlFor="name">{t("name")}</label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder={t("name")}
              value={formik?.values?.name}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start email */}
          <InputGroup>
            <label htmlFor="email">{t("email")}</label>
            <Input
              id="email"
              type="text"
              name="email"
              placeholder={t("email")}
              value={formik?.values?.email}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start phone number */}
          <InputGroup>
            <label htmlFor="phone">{t("phone")}</label>
            <Input
              id="phone"
              type="text"
              name="phone"
              placeholder={t("phone")}
              value={formik?.values?.phone}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start address */}
          <InputGroup>
            <label htmlFor="address">{t("address")}</label>
            <Input
              id="address"
              type="text"
              name="address"
              placeholder={t("address")}
              value={formik?.values?.address}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start current password */}
          <InputGroup>
            <label htmlFor="current-password">{t("current password")}</label>
            <PasswordInput
              id="current-password"
              name="old_password"
              placeholder={t("password placeholder")}
              value={formik?.values?.old_password}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start password */}
          <InputGroup>
            <label htmlFor="password">{t("password")}</label>
            <PasswordInput
              id="password"
              name="password"
              placeholder={t("password placeholder")}
              value={formik?.values?.password}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start confirm password */}
          <InputGroup>
            <label htmlFor="confirm-password">{t("confirm password")}</label>
            <PasswordInput
              id="confirm-password"
              name="password_confirmation"
              placeholder={t("confirm password")}
              value={formik?.values?.password_confirmation}
              onChange={formik.handleChange}
            />
          </InputGroup>

          {/* start button */}
          <SaveButtonSettings />
        </div>
      </div>
    </form>
  );
};
