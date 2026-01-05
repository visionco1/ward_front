import { cn } from "@utils/utils";
import { langs } from "@services/lang/i18n";
import { useTranslation } from "react-i18next";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosCheckmark } from "react-icons/io";
import { Dropdown } from "@components/ui/dropdown";
import { useNavbarHook } from "@layouts/navbar";

export const SwitchLang = ({}) => {
  return (
    <Dropdown
      position="end"
      className="[&_li]:!text-base [&_li]:!font-normal bg-primary/40 min-w-32"
      title={<SwitchLangActive />}
    >
      {langs.map((e) => (
        <SwitchLangItem key={e} lang={e} />
      ))}
    </Dropdown>
  );
};

export const SwitchLangActive = () => {
  const { i18n } = useTranslation();
  const { isHome } = useNavbarHook();

  return (
    <div
      className={cn(
        "flex gap-2 items-center !text-lg uppercase",
        isHome ? "text-white" : "text-primary"
      )}
    >
      {i18n.language}
      <IoIosArrowDown className="w-4" />
    </div>
  );
};

export const SwitchLangItem = ({ lang }: { lang: string }) => {
  const { i18n } = useTranslation();
  return (
    <li
      className="flex gap-2.5 items-center !text-primary"
      onClick={() => i18n.changeLanguage(lang)}
    >
      {lang}
      {lang == i18n.language && (
        <IoIosCheckmark className="text-primary w-4 inline-block ms-auto" />
      )}
    </li>
  );
};
