"use client";

import { ForgetPasswordFormValues, ForgetPasswordSchema } from "../../utils/schemas";
import { getErrorMessage, showErrorToast, showPrimarySuccessToast, } from "@/config/tosterUtils";
import { selectAuthError, selectAuthForgotPassword, selectAuthIsForgotPasswordLoading } from "@/store/auth/auth-selectors";
import ForgotPasswordForm from "../views/forgot-password-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { authFlowCookies } from "@/lib/auth-flow-cookies";


export default function ForgotPasswordContainer() {
  const forfgetpassword = selectAuthForgotPassword()
  const isLoading = selectAuthIsForgotPasswordLoading();
  const serverError = selectAuthError();
  const router = useRouter();
  const form = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(ForgetPasswordSchema),
    defaultValues: {
      email: "",
      method: "reset",
      plateForm: "email",
    },
  });



  const onSubmit = async (values: ForgetPasswordFormValues) => {
    try {
      const response = await forfgetpassword(values)
      authFlowCookies.setForgotFlow(); 
      router.push("verify-otp");
      showPrimarySuccessToast("Data saved successfully!");
    } catch (error) {
      showErrorToast(getErrorMessage(error));
      console.error(error);
    } finally {

    }
  };

  return (
    <ForgotPasswordForm
      onSubmit={onSubmit}
      serverError={null}
      loader={isLoading}
      form={form}
    />
  );
}