"use client";

import { cn } from "@utils/utils";
import { useId, useState } from "react";
import { TbCloudUpload } from "react-icons/tb";

type TChangeEvent = React.ChangeEvent<HTMLInputElement>;

type TInputProps = {
  name?: string;
  title?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  labelCustom?: (id: string) => React.ReactNode;
  onChange?: (event: TChangeEvent) => void;
};

export const InputFile = ({
  name,
  title,
  disabled,
  required,
  multiple,
  className,
  labelCustom,
  onChange = () => {},
}: TInputProps) => {
  const id = useId();
  const [values, setValues] = useState<any[] | null>(null);

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        disabled && "cursor-none opacity-50"
      )}
    >
      {labelCustom ? (
        <div className="[&_label]:cursor-pointer">{labelCustom(id)}</div>
      ) : (
        <label
          htmlFor={id}
          className={cn(
            "flex gap-3 px-4 py-1.5 items-center justify-center border-2 border-primary text-primary border-dashed rounded-lg cursor-pointer text-sm font-light hover:bg-primary hover:text-white transition-all duration-200",
            className
          )}
        >
          <TbCloudUpload className="text-2xl" />
          <span className="capitalize">
            {title ??
              (values?.length ? values?.map((e) => e?.name + " ") : null) ??
              "upload file"}
          </span>
        </label>
      )}

      <input
        id={id}
        name={name}
        type="file"
        className="hidden"
        onChange={(e) => {
          setValues(Array.from(e?.target?.files || []));
          onChange && onChange(e);
        }}
        multiple={multiple ?? false}
        disabled={disabled ?? false}
      />
      {required && (
        <span className="text-lg text-red-500 translate-y-1">*</span>
      )}
    </div>
  );
};
