import { cn } from "@utils/utils";
import { useAuthUser } from "@f/auth/common/state";
import { Link, useLocation } from "react-router-dom";
import { useDashboardPageDetailsHook } from "../hooks";

export const DashboardSidebar = () => {
  const { logout } = useAuthUser();
  const { pathname } = useLocation();
  const { pages, check } = useDashboardPageDetailsHook();

  return (
    <div className="relative h-full lg:w-[300px]">
      <div className="sticky top-36 bg-white rounded-md border shadow-lg">
        <DashboardSidebar.Links>
          {pages?.map((e) => (
            <DashboardSidebar.Link
              key={e.name}
              active={pathname.includes(e?.path || "")}
              {...(e.id == "logout"
                ? { onClick: () => logout() }
                : { to: e?.path || "" })}
            >
              {check(e.icon, (Icon) => (
                <Icon className="text-[22px] object-contain" />
              ))}
              {e?.name}
            </DashboardSidebar.Link>
          ))}
        </DashboardSidebar.Links>
      </div>
    </div>
  );
};

DashboardSidebar.Links = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) => {
  return <ul {...props}>{children}</ul>;
};

DashboardSidebar.Link = ({
  to,
  active,
  children,
  className,
  ...props
}: React.LiHTMLAttributes<HTMLLIElement> & {
  to?: string;
  active?: boolean;
}) => {
  return (
    <li
      className={cn(
        "text-sm capitalize text-gray-500 hover:bg-primary hover:text-white duration-200 first:rounded-t-md last:rounded-b-md",
        active ? "bg-primary text-white" : "",
        className
      )}
      {...props}
    >
      <Link
        className="px-6 py-3 flex gap-2 items-center"
        to={to ? "/dashboard/" + to : "#"}
      >
        {children}
      </Link>
    </li>
  );
};
