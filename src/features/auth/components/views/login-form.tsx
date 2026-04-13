"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { LoginFormValues } from "../../utils/schemas";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { SpinnerLoader } from "@/components/ui/spinnerloader";



interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void> | void;
  form: UseFormReturn<LoginFormValues>;
  togglePasswordVisibility: () => void;

  serverError: string | null;
  passwordShown: boolean;
  loader: boolean;
}

export default function LoginForm({
  togglePasswordVisibility,
  passwordShown,
  serverError,
  onSubmit,
  loader,
  form,
}: LoginFormProps) {

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = form;

  const remember = watch("remember");

  return (
    <Card className="w-full max-w-md mx-auto  border-muted/40">
      <CardHeader className="space-y-1 pb-6 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Welcome back
        </CardTitle>
        <CardDescription>
          Enter your email and password to access your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {serverError && (
          <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm mb-4">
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
                {...register("email")}
                className={`pl-10 ${errors.email ? "border-red-500" : ""}`}
                disabled={loader || isSubmitting}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2 text-left">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <Link
                href="forgot-password"
                className="text-sm text-primary hover:underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={passwordShown ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className={`pl-10 pr-10 ${errors.password ? "border-red-500" : ""}`}
                    disabled={loader || isSubmitting}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:bg-transparent cursor-pointer"
                    onClick={togglePasswordVisibility}
                    disabled={loader || isSubmitting}
                  >
                    {passwordShown ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                    <span className="sr-only">Toggle password visibility</span>
                  </Button>
                </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center space-x-2 text-left pt-2 pb-2">
            <Checkbox
              id="remember"
              checked={remember}
              onCheckedChange={(checked) => setValue("remember", checked as boolean)}
              disabled={loader || isSubmitting}
            />
            <Label
              htmlFor="remember"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Remember me
            </Label>
          </div>

          <Button type="submit" className="w-full font-semibold text-white rounded-full cursor-pointer disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary"
            disabled={loader || isSubmitting}>
            {loader || isSubmitting ? (
              <SpinnerLoader text="Processing..." />
            ) : "Sign In"}

          </Button>
        </form>

      </CardContent>

    </Card>
  );
}
