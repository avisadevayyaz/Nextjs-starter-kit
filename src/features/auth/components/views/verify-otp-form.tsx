"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { VerifyOtpFormValues } from "../../utils/schemas";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useEffect } from "react";


interface VerifyOTPFormProps {
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
  handleOtpInput: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
  onSubmit: (values: VerifyOtpFormValues) => Promise<void> | void;
  otpRefs: React.MutableRefObject<(HTMLInputElement | null)[]>;
  form: UseFormReturn<VerifyOtpFormValues>;
  serverError?: string | null;
  onResendOtp?: () => void;
  canResend: boolean;
  loader?: boolean;
  timer: number;
}

export default function VerifyOTPForm({
  handleOtpInput,
  handleKeyDown,
  onResendOtp,
  serverError,
  canResend,
  onSubmit,
  otpRefs,
  loader,
  timer,
  form,
}: VerifyOTPFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = form;

  const otpValue = watch("otp") ?? "";



  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-muted/40">
      <CardHeader className="space-y-1 pb-6 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Verify Code
        </CardTitle>
        <CardDescription>
          Please enter the verification code sent to your email.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {(serverError) && (
          <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-3 text-left">
            <Label className="text-sm font-medium">OTP Code</Label>

            <div className="flex gap-3 w-full">
              {[0, 1, 2, 3].map((i) => (
                <Input
                  key={i}
                  type="text"
                  maxLength={1}
                  inputMode="numeric"
                  value={otpValue[i] || ""}
                  disabled={loader || isSubmitting}
                  onChange={(e) => handleOtpInput(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  className="flex-1 h-16 text-center text-2xl font-semibold rounded-xl border-primary"
                />
              ))}
            </div>

            {errors.otp && (
              <p className="text-xs text-red-500 text-left">{errors.otp.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loader || isSubmitting || otpValue.length < 4}
            className="w-full font-semibold text-white rounded-full disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed border-none"
          >
            {loader || isSubmitting ? (
              <SpinnerLoader text="Verifying..." />
            ) : (
              "Verify Code"
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 pb-6">
        <div className="text-center text-sm text-muted-foreground w-full">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={onResendOtp}
            disabled={!canResend}
            className={`font-semibold underline-offset-4 hover:underline ${canResend ? "text-primary cursor-pointer" : "text-muted-foreground cursor-not-allowed"
              }`}
          >
            {canResend ? "Resend Code" : `Resend in ${timer}s`}
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}
