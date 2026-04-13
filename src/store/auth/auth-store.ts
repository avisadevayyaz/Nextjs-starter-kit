import type {
  Admin,
  LoginResponse,
  LoginRequest,
  ApiSuccessResponse,
  ForgotPasswordRequest,
  verifyOtpRequest,
  updatepasswordRequest,
  AdminProfileUpdateRequest,
  AdminProfileUpdateResponse,
  UpdateEmailRequest,
} from "@/features/auth/types/types";
import {
  saveJwtTokensToStorage,
  clearJwtTokensFromStorage,
} from "@/config/jwt";
import { getStorageKey } from "@/config/brand";
import authApi from "@/features/auth/api/api";
import { persist } from "zustand/middleware";
import { create } from "zustand";

export interface AuthState {
  admin: Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isForgotPasswordLoading: boolean;
  isVerifyOtpLoading: boolean;
  isUpdatePasswordLoading: boolean;
  error: string | null;
  forgotPasswordEmail: string | null;
  isOtpVerified: boolean;
  login: (data: LoginRequest) => Promise<void>;
  setAdmin: (admin: Admin | null) => void;
  logout: () => void;
  forgetpassword: (data: ForgotPasswordRequest) => Promise<void>;
  verifyOtp: (data: verifyOtpRequest) => Promise<void>;
  updatePassword: (data: updatepasswordRequest) => Promise<void>;

  isProfileLoading: boolean;
  isEmailUpdateLoading: boolean;
  updateAdminProfile: (data: AdminProfileUpdateRequest) => Promise<void>;
  updateAdminEmail: (data: UpdateEmailRequest) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      admin: null,
      isAuthenticated: false,
      isLoading: false,
      isForgotPasswordLoading: false,
      isVerifyOtpLoading: false,
      isUpdatePasswordLoading: false,
      error: null,
      forgotPasswordEmail: null,
      isOtpVerified: false,
      isProfileLoading: false,
      isEmailUpdateLoading: false,

      setAdmin: (admin) => {
        set({ admin, isAuthenticated: !!admin });
        if (typeof window !== "undefined") {
          if (admin) {
            localStorage.setItem(
              getStorageKey("auth_admin"),
              JSON.stringify(admin),
            );
          } else {
            localStorage.removeItem(getStorageKey("auth_admin"));
          }
        }
      },

      login: async (data: LoginRequest) => {
        set({ isLoading: true, error: null });
        try {
          const response: ApiSuccessResponse<LoginResponse> =
            await authApi.login(data);
          saveJwtTokensToStorage(
            response.data.accessToken,
            response.data.refreshToken,
          );
          set({
            isAuthenticated: true,
            admin: response.data.admin,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error && typeof error === "object" && "message" in error
              ? (error as { message: string }).message
              : "Login failed.";
          set({
            isAuthenticated: false,
            isLoading: false,
            error: message,
            admin: null,
          });
          throw error;
        }
      },

      logout: () => {
        set({
          admin: null,
          isAuthenticated: false,
          error: null,
          isLoading: false,
        });
        clearJwtTokensFromStorage();
        if (typeof window !== "undefined") {
          localStorage.removeItem(getStorageKey("auth_admin"));
        }
      },

      forgetpassword: async (data: ForgotPasswordRequest) => {
        set({ isForgotPasswordLoading: true, error: null });
        try {
          const response: ApiSuccessResponse<null> =
            await authApi.forgotPassword(data);
          set({
            isForgotPasswordLoading: false,
            error: null,
            forgotPasswordEmail: data.email,
            isOtpVerified: false,
          });
        } catch (error) {
          const message =
            error && typeof error === "object" && "message" in error
              ? (error as { message: string }).message
              : "Forgot password failed.";
          set({
            isForgotPasswordLoading: false,
            error: message,
          });
          throw error;
        }
      },
      verifyOtp: async (data: verifyOtpRequest) => {
        set({ isVerifyOtpLoading: true, error: null });
        try {
          const response: ApiSuccessResponse<null> =
            await authApi.verifyOtp(data);
          set({
            isVerifyOtpLoading: false,
            error: null,
            isOtpVerified: true,
          });
        } catch (error) {
          const message =
            error && typeof error === "object" && "message" in error
              ? (error as { message: string }).message
              : "OTP verification failed.";
          set({
            isVerifyOtpLoading: false,
            error: message,
          });
          throw error;
        }
      },

      updatePassword: async (data: updatepasswordRequest) => {
        set({ isUpdatePasswordLoading: true, error: null });
        try {
          const updatePassword: ApiSuccessResponse<null> =
            await authApi.updatePassword(data);
          set({
            isUpdatePasswordLoading: false,
            error: null,
            isOtpVerified: false,
            forgotPasswordEmail: null,
          });
        } catch (error) {
          const message =
            error && typeof error === "object" && "message" in error
              ? (error as { message: string }).message
              : "update password failed.";
          set({
            isUpdatePasswordLoading: false,
            error: message,
          });
          throw error;
        }
      },

      // updateAdminProfile: async (data: AdminProfileUpdateRequest) => {
      //   set({ isProfileLoading: true, error: null });

      //   try {
      //     const response = await profileapi.adminprofile(data);

      //     if (response.success && response.data) {
      //       const currentAdmin = get().admin;

      //       if (currentAdmin) {
      //         const resolvedId = response.data._id ?? currentAdmin.id;

      //         const updatedAdmin = {
      //           ...currentAdmin,
      //           name: response.data.name,
      //           profileUrl: response.data.profileUrl,
      //           id: resolvedId,
      //         };

      //         set({
      //           admin: updatedAdmin,
      //         });

      //         if (typeof window !== "undefined") {
      //           localStorage.setItem(
      //             getStorageKey("auth_admin"),
      //             JSON.stringify(updatedAdmin),
      //           );
      //         }
      //       }
      //     }

      //     set({ isProfileLoading: false });
      //   } catch (error: any) {
      //     set({
      //       isProfileLoading: false,
      //       error: error.message || "Failed to update profile",
      //     });
      //     throw error;
      //   }
      // },

      updateAdminProfile: async (data: AdminProfileUpdateRequest) => {
        set({ isProfileLoading: true, error: null });
        try {
          const response: ApiSuccessResponse<AdminProfileUpdateResponse> =
            await authApi.adminprofile(data);

          set({
            admin: response.data.admin,
            isProfileLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error && typeof error === "object" && "message" in error
              ? (error as { message: string }).message
              : "Update Profile Failed";
          set({
            isProfileLoading: false,
            error: message,
          });
          throw error;
        }
      },

      updateAdminEmail: async (data: UpdateEmailRequest) => {
        set({ isEmailUpdateLoading: true, error: null });
        try {
          const response = await authApi.updateEmail(data);
          set({
            admin: response?.data.admin,
            isEmailUpdateLoading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            isEmailUpdateLoading: false,
            error: error.message || "Failed to update email",
          });
          throw error;
        }
      },
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        admin: state.admin,
        isAuthenticated: state.isAuthenticated,
        forgotPasswordEmail: state.forgotPasswordEmail,
        isOtpVerified: state.isOtpVerified,
      }),
    },
  ),
);
