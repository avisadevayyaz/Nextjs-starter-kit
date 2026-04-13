"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UpdatePasswordFormValues } from "../../utils/schemas";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { Eye, EyeOff, Lock, Loader2 } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface UpdatePasswordFormProps {
  onSubmit: (values: UpdatePasswordFormValues) => Promise<void> | void;
  form: UseFormReturn<UpdatePasswordFormValues>;
  serverError?: string | null;
  loader?: boolean;
}

export default function UpdatePasswordForm({
  serverError,
  onSubmit,
  loader,
  form,
}: UpdatePasswordFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
  const [passwordShown, setPasswordShown] = useState(false);

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-muted/40">
      <CardHeader className="space-y-1 pb-6 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Update Password
        </CardTitle>
        <CardDescription>
          Create a new password for your account.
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
            <Label htmlFor="password" className="text-sm font-medium">New Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                placeholder="••••••••"
                {...register("password")}
                disabled={loader || isSubmitting}
                type={passwordShown ? "text" : "password"}
                className={`pl-10 pr-10 ${errors.password ? "border-red-500" : ""}`}
              />
              <button
                type="button"
                disabled={loader || isSubmitting}
                onClick={() => setPasswordShown(!passwordShown)}
                className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {passwordShown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>


          <div className="space-y-2 text-left">
            <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="confirmPassword"
                placeholder="••••••••"
                disabled={loader || isSubmitting}
                {...register("confirmPassword")}
                type={confirmPasswordShown ? "text" : "password"}
                className={`pl-10 pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
              />
              <button
                type="button"
                disabled={loader || isSubmitting}
                onClick={() => setConfirmPasswordShown(!confirmPasswordShown)}
                className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {confirmPasswordShown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loader || isSubmitting}
            className="w-full font-semibold text-white rounded-full cursor-pointer disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary"
          >

            {loader || isSubmitting ? <SpinnerLoader text="Updating..." /> : "Update Password"}
          </Button>
        </form>
      </CardContent>


    </Card>
  );
}
