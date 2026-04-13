"use client";
import { showErrorToast, showPrimarySuccessToast, getErrorMessage } from "@/config/tosterUtils";
import EmailUpdateForm from "../views/admin-emailupdate-form";
import { useAuthStore } from "@/store/auth/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
    selectAdminEmailIsLoading,
    selectUpdateAdminEmail
} from "@/store/auth/auth-selectors";
import { useState } from "react";
import {
    selectAuthIsForgotPasswordLoading,
    selectAuthIsVerifyOtpLoading,
    selectAuthForgotPassword,
    selectAuthVerifyOtp,
    selectAuthAdmin,
   
} from "@/store/auth/auth-selectors";
import {
    UnifiedEmailUpdateSchema,
    UnifiedEmailUpdateValues
} from "../../utils/schemas";

export default function EmailUpdateContainer() {
    const isForgotLoading = selectAuthIsForgotPasswordLoading()
    const isOTPVerifyLoading = selectAuthIsVerifyOtpLoading();
    const updateAdminEmail = selectUpdateAdminEmail();
    const isEmailLoading = selectAdminEmailIsLoading();
    const forgetPassword = selectAuthForgotPassword();
    const verifyOtp = selectAuthVerifyOtp();
    const [isOtpSent, setIsOtpSent] = useState(false);
    const admin = selectAuthAdmin();


    const form = useForm<UnifiedEmailUpdateValues>({
        resolver: zodResolver(UnifiedEmailUpdateSchema),
        defaultValues: { otp: "", oldEmail: admin?.email || "", newEmail: "" }
    });

    const handleSendOTP = async () => {
        if (!admin?.email) return;
        try {
            await forgetPassword({ email: admin.email });
            setIsOtpSent(true);
            form.setValue("otp", "");
            showPrimarySuccessToast("OTP sent to your current email");
        } catch (error) {
            showErrorToast(getErrorMessage(error));
        }
    };

    const onSubmit = async (values: UnifiedEmailUpdateValues) => {
        const adminId = admin?._id || admin?.id;
        if (!adminId || !admin?.email) return;
        try {
            await verifyOtp({
                email: admin.email,
                otp: Number(values.otp)
            });

            const { isOtpVerified } = useAuthStore.getState();

            if (isOtpVerified) {
                const payload = {
                    adminId: adminId,
                    oldEmail: values.oldEmail,
                    email: values.newEmail
                };
                await updateAdminEmail(payload);
                showPrimarySuccessToast("Email updated successfully!");
                setIsOtpSent(false);
                form.reset({ otp: "", oldEmail: values.newEmail, newEmail: "" });
            }
        } catch (error) {
            showErrorToast(getErrorMessage(error));
        }
    };

    return (
        <EmailUpdateForm
            isLoading={isOTPVerifyLoading || isEmailLoading}
            isSendingOTP={isForgotLoading}
            handleSendOTP={handleSendOTP}
            isOtpSent={isOtpSent}
            onSubmit={onSubmit}
            form={form}
        />
    );
}