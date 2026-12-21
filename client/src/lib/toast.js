// One place to show messages, so the toast library can be swapped without touching pages.
import hotToast from "react-hot-toast";

export const toast = {
  success: (message) => hotToast.success(message),
  error: (message) => hotToast.error(message),
};
