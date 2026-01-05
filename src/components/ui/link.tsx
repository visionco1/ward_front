import { Link as RouterLink, LinkProps, useNavigate } from "react-router-dom";

export const Link = ({ to, ...props }: LinkProps) => {
  const navigate = useNavigate();
  const isHashLink = typeof to === "string" && to.includes("#");

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    if (isHashLink) {
      event.preventDefault();
      const [path, hash] = to.split("#");
      navigate(path || "/", { replace: true });
      setTimeout(() => {
        window.location.hash = `#${hash}`;
      }, 0);
    }
  };

  return (
    <RouterLink
      to={to}
      preventScrollReset
      {...(isHashLink ? { onClick: handleClick } : {})}
      {...props}
    />
  );
};

export type TLink = LinkProps;
