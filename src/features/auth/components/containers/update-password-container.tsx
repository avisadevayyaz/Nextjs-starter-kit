"use client";

import { UpdatePasswordFormValues, UpdatePasswordSchema } from "../../utils/schemas";
import { getErrorMessage, showErrorToast, showPrimarySuccessToast, showSuccessToast } from "@/config/tosterUtils";
import { selectAuthError, selectAuthIsUpdatePasswordLoading, selectAuthUpdatepassword, selectAuthForgotPasswordEmail, selectAuthIsOtpVerified } from "@/store/auth/auth-selectors";
import UpdatePasswordForm from "../views/update-password-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { authFlowCookies } from "@/lib/auth-flow-cookies";

export default function UpdatePasswordContainer() {
    const updatepassword = selectAuthUpdatepassword()
    const isLoading = selectAuthIsUpdatePasswordLoading();
    const serverError = selectAuthError();
    const isOtpVerified = selectAuthIsOtpVerified();
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    const form = useForm<UpdatePasswordFormValues>({
        resolver: zodResolver(UpdatePasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });
    const storedEmail = selectAuthForgotPasswordEmail();
    const onSubmit = async (values: UpdatePasswordFormValues) => {
        try {

            const payload = {
                email: storedEmail || "",
                password: values.password,
            };
            const response = await updatepassword(payload);
            console.log("Update password", payload);
            authFlowCookies.clearAll();
            showPrimarySuccessToast("Data saved successfully!");
            router.push("login");
        } catch (error) {
            showErrorToast(getErrorMessage(error));
            console.error(error);
        } finally {

        }
    };
    return (
        <UpdatePasswordForm
            onSubmit={onSubmit}
            serverError={null}
            loader={isLoading}
            form={form}
        />
    );
}