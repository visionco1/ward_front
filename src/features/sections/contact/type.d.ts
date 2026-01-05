type TContactRequest = {
  name?: string;
  email?: string;
  message?: string;
  type?: string;
};
type TContactResponse = { message: string; success: boolean };
