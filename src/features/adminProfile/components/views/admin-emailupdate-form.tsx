import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    UnifiedEmailUpdateValues
} from "../../utils/schemas";

interface EmailUpdateFormProps {
    onSubmit: (values: UnifiedEmailUpdateValues) => void;
    form: UseFormReturn<UnifiedEmailUpdateValues>;
    handleSendOTP: () => void;
    isSendingOTP: boolean;
    isLoading: boolean;
    isOtpSent: boolean;
}
export default function EmailUpdateForm({
    handleSendOTP,
    isSendingOTP,
    isOtpSent,
    isLoading,
    onSubmit,
    form,
}: EmailUpdateFormProps) {
    const { register, handleSubmit, formState: { errors } } = form;

    return (
        <div className="w-full">
            <Card className="w-full border shadow-sm">
                <CardHeader className="pt-2 px-4 sm:px-6 pb-4">
                    <CardTitle className="text-xl md:text-2xl font-bold border-b pb-4">
                        Email Update
                        <p className="mt-3 text-sm font-normal text-muted-foreground">
                            For security purposes, identity verification via OTP is required before changing your email address.
                        </p>
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6 pt-0 pb-6">

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-4">
                            <div className="text-sm font-semibold ">1. Verify Identity</div>
                            <div className="space-y-2">

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleSendOTP}
                                        disabled={isSendingOTP}
                                        className={`w-full sm:w-auto border-primary text-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer rounded-full ${isSendingOTP ? "cursor-pointer disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary" : ""}`}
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
                        </div>
                        <div className={`space-y-4 ${!isOtpSent ? 'opacity-50 pointer-events-none' : ''}`}>
                            <div className="text-sm font-semibold ">2. Update Details</div>

                            <div className="space-y-2">
                                <Label className="text-xs font-medium ">Old Email Address</Label>
                                <Input
                                    type="email"
                                    {...register("oldEmail")}
                                    disabled={!isOtpSent}
                                    placeholder="Enter old email"
                                    className={`w-full border focus:ring-primary focus:border-primary ${errors.oldEmail ? 'border-red-500' : ''}`}
                                />
                                {errors.oldEmail && (
                                    <p className="text-red-500 text-xs mt-1">{errors.oldEmail.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs font-medium">New Email Address</Label>
                                <Input
                                    type="email"
                                    {...register("newEmail")}
                                    disabled={!isOtpSent}
                                    placeholder="name@example.com"
                                    className={` w-full border focus:ring-primary focus:border-primary ${errors.newEmail ? 'border-red-500' : ''}`}
                                />
                                {errors.newEmail && (
                                    <p className="text-red-500 text-xs mt-1">{errors.newEmail.message}</p>
                                )}
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading || !isOtpSent}
                            className={`${isLoading || !isOtpSent ? "cursor-pointer rounded-full disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary " : "w-full lg:w-auto bg-primary hover:bg-primary/90 text-white font-semibold cursor-pointer rounded-full  "}`}
                        >
                            {isLoading ? <SpinnerLoader text="Updating..." /> : "Update Email"}
                        </Button>
                    </form>

                </CardContent>
            </Card>
        </div>
    );
}