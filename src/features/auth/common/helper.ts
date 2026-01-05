import { parsePhoneNumber } from "react-phone-number-input";

export const getDialCode = (phone: string) => {
  return parsePhoneNumber(phone || "")?.countryCallingCode;
};

export const appendDialCodeFormData = (
  formData: FormData,
  phone?: string,
  key = "dial_code"
) => {
  if (!phone) return "";
  return formData.append(key, getDialCode(phone || "") || "");
};
