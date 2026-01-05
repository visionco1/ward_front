import { cn } from "@utils/utils";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string | number | React.ReactNode;
  customlabel?: () => string | React.ReactNode;
  type?: "checkbox" | "radio";
}

type THandleCheckboxProps = {
  name: string;
  value: any;
  event: React.ChangeEvent<HTMLInputElement>;
  func: (name: string, value: any) => void;
  data: any;
};

export const handleCheckbox = (props: THandleCheckboxProps) => {
  if (props.event.target.checked) {
    props.func(props.name, [...props.data, props.value || ""]);
  } else {
    props.func(
      props.name,
      props.data.filter((e: any) => e != props.value || "")
    );
  }
};

export const handleChangeCheckbox = (
  e: React.ChangeEvent<HTMLInputElement>,
  selected: any[],
  setSelected: (data: any[]) => void
) => {
  const value = e?.target?.value?.toString();
  setSelected(
    e?.target?.checked
      ? [...selected, value]
      : selected.filter((i) => i.toString() != value)
  );
};

const isDisabledClass = "opacity-50 border-gray-500 bg-slate-200";

export const Checkbox: React.FC<CheckboxProps> = ({
  className,
  label,
  customlabel,
  type = "checkbox",
  ...props
}) => {
  return (
    <div className="relative">
      {(props.disabled || props.readOnly) && (
        <div className="absolute inset-0 z-10"></div>
      )}
      <label
        className={cn(
          "flex items-center gap-2 *:cursor-pointer *:transition-all *:duration-900 relative",
          (props.disabled || props.readOnly) && "[&_*]:!cursor-not-allowed"
        )}
      >
        <input
          type={type ?? "checkbox"}
          className="hidden peer"
          {...props}
          onChange={(e) => props.onChange?.(e)}
        />
        {customlabel ? (
          customlabel()
        ) : (
          <>
            {type == "checkbox" ? (
              <div
                className={cn(
                  "relative w-5 h-5 border border-primary/50 rounded-md peer-checked:border-primary hover:border-primary peer-checked:*:border-primary",
                  className,
                  (props.disabled || props.readOnly) && isDisabledClass
                )}
              >
                <span className="absolute top-1/2 -translate-y-2/3 -translate-x-2/4 left-1/2 h-[4px] w-[60%] -rotate-45 border-l border-b border-transparent transition-all duration-900"></span>
              </div>
            ) : (
              <div
                className={cn(
                  "w-5 h-5 rounded-full border border-primary peer-checked:bg-primary peer-checked:*:bg-primary",
                  (props.disabled || props.readOnly) && isDisabledClass
                )}
              ></div>
            )}
            <span>{label}</span>
          </>
        )}
      </label>
    </div>
  );
};

export const CheckboxGroup = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <div
      className={cn(
        "grid md:grid-cols-2 xl:grid-cols-3 gap-3 border border-primary/20 p-3 rounded-md relative",
        className
      )}
    >
      {children}
    </div>
  );
};

export const ButtonCheckbox = ({
  type,
  children,
  className,
  ...props
}: {
  className?: ClassName;
  children: React.ReactNode;
  type?: "checkbox" | "radio";
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <label className={className}>
      <input type={type || "checkbox"} className="hidden" {...props} />
      {children}
    </label>
  );
};
