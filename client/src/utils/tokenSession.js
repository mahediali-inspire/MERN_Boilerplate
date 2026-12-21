// Keeps the access token for this tab so a reload does not log the user out.
const KEY = "accessToken";

export const loadToken = () => sessionStorage.getItem(KEY);
export const saveToken = (token) => sessionStorage.setItem(KEY, token);
export const clearToken = () => sessionStorage.removeItem(KEY);
