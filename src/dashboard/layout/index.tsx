import { cn } from "@utils/utils";
import { DashboardContent } from "./content";
import { DashboardSidebar } from "./sidebar";
import { useTranslation } from "react-i18next";
import { Container, TContainer } from "@components/ui/container";
import { Breadcrumb, TBreadcrumb } from "@components/ui/breadcrumb";

export const Dashboard = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("pt-[100px]", props?.className)} {...props}>
      {children}
    </div>
  );
};

Dashboard.Sidebar = DashboardSidebar;

Dashboard.Content = DashboardContent;

Dashboard.Container = ({ className, ...props }: TContainer) => {
  return (
    <Container
      className={cn(
        "relative grid md:grid-cols-[auto_1fr] gap-5 py-14",
        className
      )}
      {...props}
    />
  );
};

Dashboard.Breadcrumb = ({
  classNameContainer,
  options,
  ...props
}: TBreadcrumb) => {
  const { t } = useTranslation();

  return (
    <Breadcrumb
      classNameContainer={cn("!max-w-[1030px]", classNameContainer)}
      options={[{ name: t("home"), to: "/" }, ...options]}
      {...props}
    />
  );
};
