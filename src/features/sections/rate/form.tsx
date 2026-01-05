import { Image } from "@components/ui";
import { useFormRateHook } from "./hook";
import { Rate } from "@components/ui/rate";
import { Avatar } from "@components/ui/avatar";
import { Button } from "@components/ui/button";
import { useAuthUser } from "@f/auth/common/state";
import { Loading } from "@components/ui/Loading";
import { useTranslation } from "react-i18next";

export const FormRate = () => {
  const { t } = useTranslation();
  const { formik } = useFormRateHook();
  const { isAuthUser, user } = useAuthUser();

  if (!isAuthUser) return null;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">{t("customer reviews")}</h2>
      <div className="flex gap-4">
        <Avatar>
          <Image src={user?.avatar} className="w-full h-full" />
        </Avatar>
        <form onSubmit={formik.handleSubmit} className="flex-1 border relative">
          {formik.isSubmitting && <Loading />}
          <div className="flex pt-10 pb-2 ps-2 relative">
            <Rate
              value={formik.values.value}
              className="!absolute top-3 !w-20"
              onChange={(e) => formik.setFieldValue("value", e)}
            />
            <textarea
              placeholder={t("add a comment")}
              onChange={(e) => formik.setFieldValue("comment", e.target.value)}
              className="w-full outline-none placeholder:text-gray-400 font-normal max-h-8"
            ></textarea>
          </div>
          <div className="p-2 border-t bg-gray-100">
            <Button className="ms-auto !px-5 !rounded" size={"sm"}>
              {t("send", { text: "" })}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
