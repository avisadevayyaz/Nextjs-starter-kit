"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ForgetPasswordFormValues } from "../../utils/schemas";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";
import Link from "next/link";

interface ForgotPasswordFormProps {
    onSubmit: (values: ForgetPasswordFormValues) => Promise<void> | void;
    form: UseFormReturn<ForgetPasswordFormValues>;
    serverError?: string | null;
    loader?: boolean;
}

export default function ForgotPasswordForm({
    serverError,
    loader,
    onSubmit,
    form,
}: ForgotPasswordFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = form;

    return (
        <Card className="w-full max-w-md mx-auto shadow-xl border-muted/40">
            <CardHeader className="space-y-1 pb-6 text-center">
                <CardTitle className="text-2xl font-bold tracking-tight">
                    Forgot Password
                </CardTitle>
                <CardDescription>
                    Enter your registered email to receive a verification code.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                {serverError && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2 text-left">
                        <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                className={`pl-10 ${errors.email ? "border-red-500" : ""}`}
                                disabled={loader || isSubmitting}
                                {...register("email")}
                            />
                        </div>
                        {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full font-semibold rounded-full text-white cursor-pointer disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary"
                        disabled={loader || isSubmitting}
                    >
                        {loader || isSubmitting ? (
                            <SpinnerLoader text="Sending..." />
                        ) : "Continue"}

                    </Button>
                </form>
            </CardContent>

            <CardFooter className="flex flex-col gap-4 pb-6">
                <div className="text-center text-sm text-muted-foreground w-full">
                    Remember your password? {" "}
                    <Link
                        href="/auth/login"
                        className="font-semibold text-primary underline-offset-4 hover:underline cursor-pointer"
                    >
                        Sign In
                    </Link>
                </div>
            </CardFooter>
        </Card>
    );
}
