import { useCardsUser } from "./state";
import { useSubscribeHook } from "./hook";
import { Modal } from "@components/ui/modal";
import { Button } from "@components/ui/button";
import { useTranslation } from "react-i18next";
import { Loading } from "@components/ui/Loading";
import { Input, InputGroup } from "@components/ui/input";
import { Select } from "@components/ui/select";
import { setSelect } from "@helpers";

export const SubscribeModal = () => {
  const { t } = useTranslation();
  const { formik, payments } = useSubscribeHook();
  const { item, openModal, setOpenModal } = useCardsUser();

  return (
    <Modal
      onClose={() => setOpenModal(false)}
      open={openModal}
      classNameContent="w-[500px] max-w-[90vw]"
      body={() => (
        <form
          onSubmit={formik.handleSubmit}
          className="rounded-xl overflow-hidden pt-0.5 relative"
        >
          {formik.isSubmitting && <Loading />}
          <InputGroup>
            <label>{t("select payment")}</label>

            <Select
              updateValue
              options={payments}
              placeholder={t("select payment")}
              values={setSelect(payments, formik.values.payment_id, "value")}
              onChange={(e) =>
                formik.setFieldValue("payment_id", e?.[0]?.value)
              }
            />
          </InputGroup>

          <InputGroup>
            <label>{t("coupon code")}</label>
            <Input
              placeholder={t("coupon code")}
              value={formik.values.coupon_code || ""}
              onChange={(e) =>
                formik.setFieldValue("coupon_code", e.target.value)
              }
            />
          </InputGroup>

          <div className="mb-4 space-y-1 *:flex *:items-center *:justify-between text-gray-600">
            <p className="font-semibold">
              {t("original price")} :<span>{t("S.R", { t: item?.price })}</span>
            </p>
          </div>

          <Button
            outline
            size="sm"
            font="semibold"
            className="rounded-xl w-full !h-auto py-2"
          >
            {t("subscribe")}{" "}
            <span className="gap-2 inline-flex items-end ps-0.5">
              {t("S.R", { t: item?.price })}{" "}
              <span className="text-gray-400 text-xs font-normal line-through">
                {t("S.R", { t: item?.old_price })}{" "}
              </span>
            </span>
          </Button>
        </form>
      )}
    />
  );
};
