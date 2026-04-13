"use client";
import { selectAuthVerifyOtp, selectAuthForgotPassword, selectAuthIsVerifyOtpLoading, selectAuthError, selectAuthForgotPasswordEmail } from "@/store/auth/auth-selectors";
import { getErrorMessage, showErrorToast, showPrimarySuccessToast, } from "@/config/tosterUtils";
import { VerifyOtpFormValues, VerifyOtpSchema } from "../../utils/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import VerifyOTPForm from "../views/verify-otp-form";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function VerifyOTPContainer() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const storedEmail = selectAuthForgotPasswordEmail();
  const [canResend, setCanResend] = useState(false);
  const forgotpassword = selectAuthForgotPassword();
  const isLoading = selectAuthIsVerifyOtpLoading();
  const [timer, setTimer] = useState(60);
  const verifyotp = selectAuthVerifyOtp()
  const serverError = selectAuthError();
  const router = useRouter();


  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimer(60);
    setCanResend(false);
    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);
  const form = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(VerifyOtpSchema),
    defaultValues: {
      email: storedEmail || "",
      otp: "",
    },
  });

  useEffect(() => {
    if (storedEmail) {
      form.setValue("email", storedEmail);
    }
  }, [storedEmail, form]);

  const handleOtpInput = (e: React.ChangeEvent<HTMLInputElement>, i: number) => {
    const val = e.target.value.replace(/\D/, "");
    if (val.length > 1) return; 

    const currentOtp = form.getValues("otp") || "";
    const otpArray = currentOtp.padEnd(4, " ").split("");
    otpArray[i] = val || " ";
    const newOtpStr = otpArray.join("").replace(/\s/g, "");
    form.setValue("otp", newOtpStr, { shouldValidate: true });

    if (val && i < 3) {
      otpRefs.current[i + 1]?.focus();
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, i: number) => {
    if (e.key === "Backspace" && !form.getValues("otp")[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }
  };
  const onSubmit = async (values: VerifyOtpFormValues) => {

    console.log(values, "akkaka");
    try {
      const payload = {
        ...values,
        email: storedEmail || values.email || "",
        otp: Number(values.otp),
      };
      await verifyotp(payload);
      console.log("OTP verify", payload);
      router.push("update-password");
      showPrimarySuccessToast("Data saved successfully!");
    } catch (error) {
      showErrorToast(getErrorMessage(error));
      console.error(error);
    } finally {

    }
  };
  const handleResendOtp = async () => {
    if (!storedEmail || !canResend) {
      return;
    }
    try {
      await forgotpassword({ email: storedEmail });
      showPrimarySuccessToast("OTP resent successfully!");
      form.setValue("otp", "");
      otpRefs.current.forEach((ref) => {
        if (ref) ref.value = "";
      });
      otpRefs.current[0]?.focus();
      startTimer();
    } catch (error) {
      showErrorToast(getErrorMessage(error));
    } finally {
    }
  };


  return (
    <VerifyOTPForm
      handleOtpInput={handleOtpInput}
      onResendOtp={handleResendOtp}
      handleKeyDown={handleKeyDown}
      canResend={canResend}
      onSubmit={onSubmit}
      serverError={null}
      otpRefs={otpRefs}
      loader={isLoading}
      timer={timer}
      form={form}
    />
  );
}