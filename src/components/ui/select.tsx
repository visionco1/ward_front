import { useEffect, useState } from "react";
import Selects, { SelectProps } from "react-dropdown-select";

type OptionType = {
  [key: string]: any;
};

const defaultOption: OptionType = {
  label: "",
  value: "",
};

interface ExtendedSelectProps<T> extends Omit<SelectProps<T>, "values"> {
  clear?: any;
  values?: T[];
  updateValue?: boolean;
  multi?: boolean; // added multi prop
  appendToBody?: boolean; // added multi prop
  customInput?: boolean;
}

export const Select = <T extends OptionType = typeof defaultOption>({
  clear,
  values = [],
  updateValue = false,
  multi = false, // added default value
  appendToBody = false, // added default value
  customInput = false,
  ...props
}: ExtendedSelectProps<T>) => {
  const [selectedValues, setSelectedValues] = useState<T[]>();

  useEffect(() => {
    if (
      updateValue &&
      JSON.stringify(values) !== JSON.stringify(selectedValues)
    ) {
      setSelectedValues(values);
    }
  }, [values, updateValue]);

  useEffect(() => {
    if (clear) setSelectedValues([]);
  }, [clear]);

  return (
    <div className="w-full dropdown-select">
      <Selects
        {...props}
        multi={multi || false}
        searchBy={props.labelField}
        values={selectedValues ?? []}
        onChange={(value) => {
          setSelectedValues(value);
          props?.onChange && props?.onChange(value);
        }}
        // start append to body
        {...(appendToBody
          ? {
              portal:
                typeof document !== "undefined" ? document.body : undefined,
              onDropdownOpen: () => {
                document
                  .querySelector("body > div > .react-dropdown-select-dropdown")
                  ?.classList?.add("!z-50");
              },
            }
          : "")}
      />
      <CustomInputHidden
        name={props?.name}
        status={customInput}
        values={selectedValues?.map((e) => e?.[props?.valueField ?? "value"])}
      />
    </div>
  );
};

const CustomInputHidden = ({
  name,
  values,
  status,
}: {
  name?: string;
  values?: any[];
  status: boolean;
}) => {
  if (!status || !name || !values?.length) return;
  return <input type="text" name={name} value={values} />;
};

export type { OptionType };
