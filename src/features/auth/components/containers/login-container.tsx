"use client";

import { selectAuthError, selectAuthIsLoading, selectAuthLogin } from "@/store/auth/auth-selectors";
import { getErrorMessage, showErrorToast,showPrimarySuccessToast, } from "@/config/tosterUtils";
import { LoginFormValues, LoginSchema } from "../../utils/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import LoginForm from "../views/login-form";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function LoginContainer() {
    const [passwordShown, setPasswordShown] = useState(false);
    const isLoading = selectAuthIsLoading();
    const serverError = selectAuthError();
    const login = selectAuthLogin();
    const router = useRouter();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
            remember: false,
        },
    });

    const onSubmit = async (values: LoginFormValues): Promise<void> => {
        try {
            const response = await login(values);
            router.push("/dashboard");
           showPrimarySuccessToast("Login successfully!");
        } catch (error: unknown) {
            console.log("serverError",serverError);
            showErrorToast(getErrorMessage(error));
}

    };

    const togglePasswordVisibility = () => {
        setPasswordShown((prev) => !prev);
    };

    return (
        <LoginForm
            togglePasswordVisibility={togglePasswordVisibility}
            passwordShown={passwordShown}
            onSubmit={onSubmit}
            serverError={serverError}
            loader={isLoading}
            form={form}

        />
    );
}