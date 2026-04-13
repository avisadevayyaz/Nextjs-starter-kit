import { useAuthStore } from "./auth-store";

export const selectAuthIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const selectAuthIsLoading = () =>
  useAuthStore((state) => state.isLoading);
export const selectAuthIsForgotPasswordLoading = () =>
  useAuthStore((state) => state.isForgotPasswordLoading);
export const selectAuthIsVerifyOtpLoading = () =>
  useAuthStore((state) => state.isVerifyOtpLoading);
export const selectAuthIsUpdatePasswordLoading = () =>
  useAuthStore((state) => state.isUpdatePasswordLoading);
export const selectAuthLogout = () => useAuthStore((state) => state.logout);
export const selectAuthError = () => useAuthStore((state) => state.error);
export const selectAuthLogin = () => useAuthStore((state) => state.login);
export const selectAuthAdmin = () => useAuthStore((state) => state.admin);
export const selectAuthForgotPassword = () =>
  useAuthStore((state) => state.forgetpassword);
export const selectAuthVerifyOtp = () =>
  useAuthStore((state) => state.verifyOtp);
export const selectAuthUpdatepassword = () =>
  useAuthStore((state) => state.updatePassword);
export const selectAuthForgotPasswordEmail = () =>
  useAuthStore((state) => state.forgotPasswordEmail);
export const selectAuthIsOtpVerified = () =>
  useAuthStore((state) => state.isOtpVerified);
export const selectAdminProfileIsLoading = () =>
  useAuthStore((state) => state.isProfileLoading);
export const selectAdminEmailIsLoading = () =>
  useAuthStore((state) => state.isEmailUpdateLoading);
export const selectUpdateAdminProfile = () =>
  useAuthStore((state) => state.updateAdminProfile);
export const selectUpdateAdminEmail = () =>
  useAuthStore((state) => state.updateAdminEmail);
