import { Button } from "@components/ui/button";
import { Input, InputGroup } from "@components/ui/input";
import { IoArrowForwardOutline } from "react-icons/io5";
import { useFromContacthook } from "./hook";
import { useTranslation } from "react-i18next";

export const FromContact = () => {
  const { t } = useTranslation();
  const { data, setData, handleSubmit } = useFromContacthook();
  return (
    <form className="py-6 flex gap-4 flex-col" onSubmit={handleSubmit}>
      <div className="grid gap-[inherit] lg:grid-cols-2">
        <InputGroup>
          <label>{t("your name")}</label>
          <Input
            type="text"
            placeholder={t("name")}
            className="border-0 border-b px-0 py-1"
            value={data.name}
            onChange={(e) =>
              setData((old) => ({ ...old, name: e.target.value }))
            }
          />
        </InputGroup>
        <InputGroup>
          <label>{t("your email")}</label>
          <Input
            type="email"
            placeholder={t("email")}
            className="border-0 border-b px-0 py-1"
            value={data.email}
            onChange={(e) =>
              setData((old) => ({ ...old, email: e.target.value }))
            }
          />
        </InputGroup>
      </div>
      <InputGroup>
        <label>{t("your subject")}</label>
        <Input
          type="text"
          placeholder={t("subject")}
          className="border-0 border-b px-0 py-1"
          value={data.type}
          onChange={(e) => setData((old) => ({ ...old, type: e.target.value }))}
        />
      </InputGroup>
      <InputGroup>
        <label className="text-primary">{t("message")}</label>
        <textarea
          rows={3}
          className="border-0 border-b-2 border-primary px-0 py-1 outline-0"
          placeholder={t("write to here")}
          value={data.message}
          onChange={(e) =>
            setData((old) => ({ ...old, message: e.target.value }))
          }
        />
      </InputGroup>
      <Button className="w-max px-5" size="sm">
        <span className="flex items-center gap-2">
          {t("send", { text: t("message") })}{" "}
          <IoArrowForwardOutline className="text-xl rtl:rotate-180" />
        </span>
      </Button>
    </form>
  );
};
