import { Button, ButtonProps } from "@components/ui/button";
import { cn } from "@utils/utils";
import { t } from "i18next";

export const SaveButtonSettings = ({ className, ...props }: ButtonProps) => {
  return (
    <Button
      className={cn("uppercase text-sm !font-semibold", className)}
      {...props}
    >
      {t("save", { text: t("changes") })}
    </Button>
  );
};
