import {
  AdminProfileUpdateRequest,
  AdminProfileUpdateResponse,
  ApiSuccessResponse,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  UpdateEmailRequest,
  UpdateEmailResponse,
  updatepasswordRequest,
  verifyOtpRequest,
} from "../types/types";
import apiClient from "@/lib/api-client";
import { authRoutes } from "./routes";


const authApi = {
  login: async function login(
    data: LoginRequest,
  ): Promise<ApiSuccessResponse<LoginResponse>> {
    return apiClient.post<ApiSuccessResponse<LoginResponse>>(
      authRoutes.login,
      data,
      false,
    );
  },

  forgotPassword: async function forgotPassword(
    data: ForgotPasswordRequest,
  ): Promise<ApiSuccessResponse<null>> {
    return apiClient.post<ApiSuccessResponse<null>>(
      authRoutes.forgotPassword,
      data,
      false,
    );
  },

  verifyOtp: async function verifyotp(
    data: verifyOtpRequest,
  ): Promise<ApiSuccessResponse<null>> {
    return apiClient.post<ApiSuccessResponse<null>>(
      authRoutes.verifyotp,
      data,
      false,
    );
  },

  updatePassword: async function updatepassword(
    data: updatepasswordRequest,
  ): Promise<ApiSuccessResponse<null>> {
    return apiClient.post<ApiSuccessResponse<null>>(
      authRoutes.updatepassword,
      data,
      false,
    );
  },

  adminprofile: async function adminprofile(
    data: AdminProfileUpdateRequest,
  ): Promise<ApiSuccessResponse<AdminProfileUpdateResponse>> {
    return apiClient.post<ApiSuccessResponse<AdminProfileUpdateResponse>>(
      authRoutes.adminprofielupdtae,
      data,
    );
  },

  updateEmail: async function updateEmail(
    data: UpdateEmailRequest,
  ): Promise<ApiSuccessResponse<UpdateEmailResponse>> {
    return apiClient.post<ApiSuccessResponse<UpdateEmailResponse>>(
      authRoutes.email,
      data,
    );
  },

  uploadImage: async function uploadImage(
    file: File,
  ): Promise<ApiSuccessResponse<string>> {
    const formData = new FormData();
    formData.append("file", file);
    return apiClient.post<ApiSuccessResponse<string>>(
      authRoutes.uploadimages,
      formData,
    );
  },
};

export default authApi;
