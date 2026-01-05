import { cn } from "@utils/utils";
import { Container } from "./container";
import { Link, LinkProps } from "react-router-dom";

export const FooterUi = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <footer
      className={cn(
        "pt-16 lg:pt-40 relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/60 text-white text-xl",
        className
      )}
    >
      {children}
    </footer>
  );
};
FooterUi.displayName = "FooterUi";

export const FooterContainer = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <Container className={cn("relative z-10", className)}>{children}</Container>
  );
};
FooterUi.Container = FooterContainer;

export const FooterGroups = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <div
      className={cn(
        "grid max-lg:justify-center lg:grid-cols-[35%_1fr_1fr] gap-10 xl:gap-20 mb-16",
        className
      )}
    >
      {children}
    </div>
  );
};
FooterUi.Groups = FooterGroups;

export const FooterGroup = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return <div className={cn("capitalize", className)}>{children}</div>;
};
FooterUi.Group = FooterGroup;

export const FooterDescription = ({
  className,
  ...props
}: React.ComponentProps<"p">) => {
  return (
    <p
      className={cn("max-w-[500px] text-sm mt-3 font-normal", className)}
      {...props}
    />
  );
};
FooterUi.Description = FooterDescription;

export const FooterGroupTitle = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <h3 className={cn("font-medium mb-5 text-base", className)}>{children}</h3>
  );
};
FooterUi.GroupTitle = FooterGroupTitle;

export const FooterGroupList = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return <ul className={cn("grid gap-5", className)}>{children}</ul>;
};
FooterUi.GroupList = FooterGroupList;

export const FooterGroupListItem = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <li
      className={cn(
        "flex gap-2 text-sm hover:text-secondary duration-200 font-normal",
        className
      )}
    >
      {children}
    </li>
  );
};
FooterUi.ListItem = FooterGroupListItem;

export const FooterGroupListItemLink = ({ className, ...props }: LinkProps) => {
  return (
    <Link className={cn("flex gap-2 items-center", className)} {...props} />
  );
};
FooterUi.ListItemLink = FooterGroupListItemLink;

export const FooterCopyRight = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <div
      className={cn(
        "flex gap-2 justify-center items-center h-16 border-t border-white/30 text-xs font-medium",
        className
      )}
    >
      {children}
    </div>
  );
};
FooterUi.CopyRight = FooterCopyRight;
