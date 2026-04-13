
import { showErrorToast, showPrimarySuccessToast, getErrorMessage } from "@/config/tosterUtils";
import PasswordUpdateForm from "../views/admin-passwordupdate-form";
import { useAuthStore } from "@/store/auth/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
    UnifiedPasswordUpdateSchema,
    UnifiedPasswordUpdateValues
} from "../../../auth/utils/schemas";
import {
    selectAuthAdmin,
    selectAuthForgotPassword,
    selectAuthVerifyOtp,
    selectAuthUpdatepassword,
    selectAuthIsForgotPasswordLoading,
    selectAuthIsVerifyOtpLoading,
    selectAuthIsUpdatePasswordLoading,
    
} from "@/store/auth/auth-selectors";
import { useState } from "react";
export default function PasswordUpdateContainer() {
    const isForgotLoading = selectAuthIsForgotPasswordLoading();
    const isUpdateLoading = selectAuthIsUpdatePasswordLoading();
    const isVerifyLoading = selectAuthIsVerifyOtpLoading();
    const forgetPassword = selectAuthForgotPassword();
    const updatePassword = selectAuthUpdatepassword();
    const [isOtpSent, setIsOtpSent] = useState(false);
    const verifyOtp = selectAuthVerifyOtp();
    const admin = selectAuthAdmin();


    const form = useForm<UnifiedPasswordUpdateValues>({
        resolver: zodResolver(UnifiedPasswordUpdateSchema),
        defaultValues: { otp: "", password: "", confirmPassword: "" }
    });

    const handleSendOTP = async () => {
        if (!admin?.email) return;
        try {
            await forgetPassword({ email: admin.email });
            setIsOtpSent(true);
            form.setValue("otp", "");
            showPrimarySuccessToast("OTP sent to your email!");
        } catch (error) {
            showErrorToast(getErrorMessage(error));
        }
    };

    const onSubmit = async (values: UnifiedPasswordUpdateValues) => {
        if (!admin?.email) return;
        try {

            await verifyOtp({
                email: admin.email,
                otp: Number(values.otp)
            });

            const { isOtpVerified } = useAuthStore.getState();

            if (isOtpVerified) {
                await updatePassword({
                    email: admin.email,
                    password: values.password,
                });

                showPrimarySuccessToast("Password updated successfully!");
                setIsOtpSent(false);
                form.reset();
            }
        } catch (error) {
            showErrorToast(getErrorMessage(error));
        }
    };

    return (
        <PasswordUpdateForm
            isLoading={isVerifyLoading || isUpdateLoading}
            isSendingOTP={isForgotLoading}
            handleSendOTP={handleSendOTP}
            isOtpSent={isOtpSent}
            onSubmit={onSubmit}
            form={form}
        />
    );
}