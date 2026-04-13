import { getCookieKey } from "@/config/brand";

const FORGOT_FLOW_COOKIE = getCookieKey("forgot_flow");
const OTP_VERIFIED_COOKIE = getCookieKey("otp_verified");

const MAX_AGE_FLOW = 60 * 10;

export const authFlowCookies = {
  names: { forgotFlow: FORGOT_FLOW_COOKIE, otpVerified: OTP_VERIFIED_COOKIE },

  setForgotFlow(): void {
    if (typeof document === "undefined") return;
    document.cookie = `${FORGOT_FLOW_COOKIE}=1; path=/; max-age=${MAX_AGE_FLOW}; SameSite=Lax`;
  },

  setOtpVerified(): void {
    if (typeof document === "undefined") return;
    document.cookie = `${OTP_VERIFIED_COOKIE}=1; path=/; max-age=${MAX_AGE_FLOW}; SameSite=Lax`;
  },

  clearForgotFlow(): void {
    if (typeof document === "undefined") return;
    document.cookie = `${FORGOT_FLOW_COOKIE}=; path=/; max-age=0`;
  },

  clearOtpVerified(): void {
    if (typeof document === "undefined") return;
    document.cookie = `${OTP_VERIFIED_COOKIE}=; path=/; max-age=0`;
  },

  clearAll(): void {
    authFlowCookies.clearForgotFlow();
    authFlowCookies.clearOtpVerified();
  },
};