import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UnifiedPasswordUpdateValues } from "@/features/auth/utils/schemas";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";




interface PasswordUpdateFormProps {
  onSubmit: (values: UnifiedPasswordUpdateValues) => void;
  form: UseFormReturn<UnifiedPasswordUpdateValues>;
  handleSendOTP: () => void;
  isSendingOTP: boolean;
  isLoading: boolean;
  isOtpSent: boolean;


}

export default function PasswordUpdateForm({
  handleSendOTP,
  isSendingOTP,
  isLoading,
  isOtpSent,
  onSubmit,
  form,
}: PasswordUpdateFormProps) {
  const { register, handleSubmit, formState: { errors } } = form;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="w-full">
      <Card className="w-full border shadow-sm">
        <CardHeader className="pt-2 px-4 sm:px-6 pb-4">
          <CardTitle className="text-xl md:text-2xl font-bold  border-b pb-4">
            Update Password
            <p className="mt-2 text-sm text-muted-foreground"> For security purposes, identity verification via OTP is required before changing your password address.</p>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 pt-0 pb-6">

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div className="text-sm font-semibold ">1. Verify Identity</div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSendOTP}
                  disabled={isSendingOTP}
                  className={`w-full sm:w-auto border-primary text-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer ${isSendingOTP ? "cursor-pointer disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary" : ""}`}
                >
                  {isSendingOTP ? <SpinnerLoader text="Sending..." /> : "Send OTP"}
                </Button>
                <div className="flex-1 space-y-1">
                  <Input
                    type="text"
                    placeholder="Enter 4-digit code"
                    {...register("otp")}
                    maxLength={4}
                    disabled={!isOtpSent}
                    className={`w-full border focus:ring-primary focus:border-primary ${errors.otp ? 'border-red-500' : ''}`}
                  />
                  {errors.otp && (
                    <p className="text-red-500 text-xs mt-1">{errors.otp.message}</p>
                  )}
                </div>
              </div>
            </div>


            <div className={`space-y-4 ${!isOtpSent ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="text-sm font-semibold ">2. Set New Password</div>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-medium ">New Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                      placeholder="••••••••"
                      disabled={!isOtpSent}
                      className={`w-full border focus:ring-primary focus:border-primary pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2  hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-medium ">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      {...register("confirmPassword")}
                      placeholder="••••••••"
                      disabled={!isOtpSent}
                      className={`w-full border focus:ring-primary focus:border-primary pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2  hover:text-gray-700"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !isOtpSent}
              className={`${isLoading || !isOtpSent ? "cursor-pointer rounded-full disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary " : "w-full lg:w-auto bg-primary hover:bg-primary/90 text-white font-semibold cursor-pointer rounded-full  "}`}

            >
              {isLoading ? <SpinnerLoader text="Updating..." /> : "Update Password"}
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  );
}