import toast from "react-hot-toast";

// check string in array
const inArray = (array: (string | number)[], value: string | number) =>
  (array ?? []).includes(value);

// check array in array return boolean
const inArrays = (
  array: (string | number)[],
  values: (string | number)[]
): boolean => values.some((value) => (array ?? []).includes(value));

// check is home page
const isHome = (pathname?: string) =>
  inArray(["/", "/ar", "/en", "/home"], pathname || location?.pathname || "");

// convart to LowerCase
const tlc = (text: string) => text.toLowerCase();

// check value is string
const isString = (value: unknown): value is string => typeof value === "string";

// convart _ to space
// const _toSpace = (text: string) => (isString(text) ? text?.replaceAll('_', ' ') : '')

// convart _ to space
const arrayToString = (array?: any[] | string) =>
  array ? (Array.isArray(array) ? array.toString() : array) : "";

// convart space to _
// const spaceTo_ = (text: string) => (isString(text) ? text?.replaceAll(' ', '_') : '')

// print error toast
const catchError = (error: any) =>
  (error?.response
    ? error?.response?.data?.errors || error?.response?.data.message
    : error?.message) || "";

const errorsArray = (error: any): string[] => {
  const myErrors = catchError(error);

  if (Array.isArray(myErrors)) {
    return myErrors.filter((e): e is string => typeof e === "string");
  }

  if (typeof myErrors === "object" && myErrors !== null) {
    return Object.values(myErrors)
      .flat()
      .filter((e): e is string => typeof e === "string");
  }

  return [];
};

const printError = (error: any) => toast.error(catchError(error));

// shortText
const shortText = (text: string, start = 0, end = 140, dots = true) => {
  return isString(text)
    ? text?.slice(start, end) + (dots && text.length >= end ? "..." : "")
    : "";
};

// first letter to uppercase
const flUppercase = (text: string) => text?.[0].toUpperCase() + text?.slice(1);

function stripTags(text: string) {
  return text.replace(/<[^>]+>/g, "");
}

// from object to
const convertToBracketNotation = (data: any, root = ""): any => {
  const result: any = {};

  for (const key in data) {
    if (data.hasOwnProperty(key)) {
      const value = data[key];
      const formKey = root ? `${root}[${key}]` : key;

      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        !(value instanceof File)
      ) {
        const nestedResult = convertToBracketNotation(value, formKey);
        Object.assign(result, nestedResult);
      } else {
        result[formKey] = value;
      }
    }
  }

  return result;
};

// convert formData to object
const formDataToObject = (formData: FormData) => {
  const formDataObj: { [key: string]: any } = {};
  formData.forEach((value, key) => {
    formDataObj[key] = value;
  });
  return formDataObj;
};

const appendFormData = (formData: FormData, data: any) => {
  const convertedData = convertToBracketNotation(data);

  for (const key in convertedData) {
    if (convertedData.hasOwnProperty(key) && convertedData?.[key]) {
      formData.append(key, convertedData[key]);
    }
  }
};

const appendFormDataNestedArrays = (
  formData: FormData,
  data: any,
  clearEmptyValue?: boolean
) => {
  const convertedData = convertToBracketNotation(data);

  for (const key in convertedData) {
    if (clearEmptyValue && !convertedData?.[key]) continue;

    if (convertedData.hasOwnProperty(key)) {
      if (Array.isArray(convertedData[key])) {
        convertedData[key].forEach((value: any, i: number) => {
          formData.append(`${key}[${i}]`, value);
        });
      } else {
        formData.append(key, convertedData[key]);
      }
    }
  }
};

const setSelect = (
  data: any,
  check: any,
  key = "id",
  isOneSetFirst = false
) => {
  if (data?.length > 0) {
    if (isOneSetFirst && data?.length == 1) return data ?? [];
    else return check ? data?.filter((item: any) => check == item?.[key]) : [];
  } else return [];
};

const setMultiSelect = (
  data: any,
  check: any[],
  key = "id",
  isOneSetFirst = false
) => {
  if (data?.length > 0) {
    if (isOneSetFirst && data?.length == 1) return data ?? [];
    else
      return check
        ? data?.filter((item: any) =>
            check?.some((check) => check == item?.[key])
          )
        : [];
  } else return [];
};

const isFunction = (functionToCheck: any): functionToCheck is Function => {
  return (
    functionToCheck && {}.toString.call(functionToCheck) === "[object Function]"
  );
};

const isEqualArray = (array1: any[], array2: any[]) => {
  return JSON.stringify(array1) === JSON.stringify(array2);
};

const deepClone = (obj: any) => {
  return JSON.parse(JSON.stringify(obj));
};

const autoDownloadFile = (url: string, name?: string) => {
  if (!document || !url) return;

  const link = document.createElement("a");
  link.href = url;
  link.download = name ?? "";
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
};

const getUrlUpToPage = (endPage: string): string | undefined => {
  // Check if running in a browser environment
  if (typeof window !== "undefined") {
    const pathname = window.location.pathname;

    // Find the index of the endPage in the pathname
    const endPageIndex = pathname.indexOf(endPage);

    if (endPageIndex !== -1) {
      // Return the full URL up to and including the endPage
      return pathname.slice(0, endPageIndex + endPage.length);
    }

    // If endPage is not found, return the full pathname
    return pathname;
  }

  // Return undefined if not in a browser environment
  return "";
};

const findInTree = <
  T extends Record<string, any>,
  K extends keyof T = "id",
  V extends T[K] | T[K][] = T[K]
>(
  data: T[],
  value: V,
  key: K = "id" as K,
  childrenKey: keyof T = "children",
  parents: T[] = []
): V extends T[K][] ? T[] : T | null => {
  const results: T[] = [];
  const valuesSet = new Set(Array.isArray(value) ? value : [value]);

  for (const item of data) {
    const currentParents = [...parents];

    if (valuesSet.has(item[key])) {
      results.push({
        ...item,
        ...(!item?.parent ? { parent: parents[parents.length - 1] } : {}),
        parents: currentParents,
      } as T);
    }

    if (Array.isArray(item[childrenKey])) {
      const found = findInTree(
        item[childrenKey] as T[],
        value,
        key,
        childrenKey,
        [...currentParents, item]
      );

      if (found) {
        if (Array.isArray(found)) {
          results.push(...(found as T[]));
        } else {
          results.push(found as T);
        }
      }
    }
  }

  return (
    Array.isArray(value) ? results : results[0] || null
  ) as V extends T[K][] ? T[] : T | null;
};

const hexToRgb = (hex: string) => {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
};

const params = (route: string, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return queryString ? `${route}?${queryString}` : route;
};

export {
  inArray,
  inArrays,
  isHome,
  arrayToString,
  errorsArray,
  // _toSpace,
  // spaceTo_,
  tlc,
  printError,
  catchError,
  isString,
  shortText,
  flUppercase,
  stripTags,
  convertToBracketNotation,
  formDataToObject,
  appendFormData,
  appendFormDataNestedArrays,
  setSelect,
  setMultiSelect,
  isFunction,
  isEqualArray,
  deepClone,
  autoDownloadFile,
  getUrlUpToPage,
  findInTree,
  hexToRgb,
  params,
};
