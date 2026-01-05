import Cookies from "js-cookie";

const getToken = () => Cookies.get("token");
const token = () => ({ headers: tokenBearer() });
const tokenBearer = () => ({ Authorization: `Bearer ${getToken()}` });

export { getToken, tokenBearer, token };
