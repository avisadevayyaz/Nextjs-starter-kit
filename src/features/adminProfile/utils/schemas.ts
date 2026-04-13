import { z } from "zod";
import { VerifyOtpSchema } from "../../auth/utils/schemas";

export const AdminProfileSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    profileImage: z.any().optional(),
});

export type AdminProfileFormValues = z.infer<typeof AdminProfileSchema>;

export const UnifiedEmailUpdateSchema = VerifyOtpSchema.pick({ otp: true }).extend({
    oldEmail: z.string().min(1, "Old email is required").email("Invalid email address."),
    newEmail: z.string().min(1, "New email is required").email("Invalid email address."),
});

export type UnifiedEmailUpdateValues = z.infer<typeof UnifiedEmailUpdateSchema>;
