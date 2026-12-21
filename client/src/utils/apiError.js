// Turns an axios error into text for the user.
export const getApiErrorMessage = (error, fallback = "Something went wrong") =>
  error?.response?.data?.errors?.[0]?.message ?? error?.response?.data?.message ?? fallback;
