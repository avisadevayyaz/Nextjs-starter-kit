import z from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Invalid email address."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(8, "Password must be at least 8 characters."),
  remember: z.boolean().optional(),
});
export type LoginFormValues = z.infer<typeof LoginSchema>;

export const ForgetPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Invalid email address."),
  method: z.string().optional(),
  plateForm: z.string().optional(),
});

export type ForgetPasswordFormValues = z.infer<typeof ForgetPasswordSchema>;

export const VerifyOtpSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  otp: z.string().length(4, { message: "Please enter the code." }),
});

export type VerifyOtpFormValues = z.infer<typeof VerifyOtpSchema>;

export const UpdatePasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "Password is required.")
      .min(8, "Password must be at least 8 characters."),
    confirmPassword: z
      .string()
      .min(1, "Confirm Password is required.")
      .min(8, "Password must be at least 8 characters."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type UpdatePasswordFormValues = z.infer<typeof UpdatePasswordSchema>;
export const UnifiedPasswordUpdateSchema = VerifyOtpSchema.pick({ otp: true })
  .merge(UpdatePasswordSchema)
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type UnifiedPasswordUpdateValues = z.infer<
  typeof UnifiedPasswordUpdateSchema
>;
