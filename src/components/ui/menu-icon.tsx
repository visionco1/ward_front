import { cn } from "@utils/utils";

export const MenuIcon = ({
  open,
  className,
  setOpen,
}: {
  open: boolean;
  className?: ClassName;
  setOpen: (open: boolean) => void;
}) => {
  return (
    <button
      className={cn(
        "text-gray-300 relative focus:outline-none bg-transparent",
        className
      )}
      onClick={() => setOpen?.(!open)}
    >
      <div className="grid gap-2">
        <MenuIconItem
          className={cn(open && "rotate-45", open && "translate-y-[11px]")}
        />
        <MenuIconItem className={cn(open && "opacity-0")} />
        <MenuIconItem
          className={cn(open && "-rotate-45", open && "-translate-y-[11px]")}
        />
      </div>
    </button>
  );
};

export const MenuIconItem = ({ className }: { className: ClassName }) => {
  return (
    <span
      className={cn(
        "block h-[3.5px] w-7 bg-current transform transition duration-500 ease-in-out rounded-sm",
        className
      )}
    ></span>
  );
};
