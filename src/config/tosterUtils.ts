"use client";

import { toast } from "sonner";
const base = {
  duration: 4000,
  unstyled: true,
  classNames: {
    toast: "rounded-md px-4 py-3 shadow text-white flex items-center gap-2",
  },
};

export const showSuccessToast = (message: string) => {
  toast(message, {
    ...base,
    classNames: {
      toast: `${base.classNames.toast} bg-gradient-to-r from-blue-500 to-blue-300`,
    },
  });
};
export const showPrimarySuccessToast = (message: string) => {
  toast.success(message);
};
export const showErrorToast = (message: string) => {
  toast.error(message);
};
export const showWarningToast = (message: string) => {
  toast(message, {
    ...base,
    classNames: {
      toast: `${base.classNames.toast} bg-orange-500`,
    },
  });
};

export const showInfoToast = (message: string) => {
  toast(message, {
    ...base,
    classNames: {
      toast: `${base.classNames.toast} bg-cyan-500`,
    },
  });
};

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    return String((error as { message: unknown }).message);
  }

  return "Something went wrong";
};
