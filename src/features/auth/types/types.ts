export interface LoginRequest {
  email: string;
  password: string;
}

export interface Admin {
  id: string;
  _id?: string;
  email: string;
  name: string;
  profileUrl?: string;
}

export interface LoginResponse {
  admin: Admin;
  accessToken: string;
  refreshToken: string;
}

export interface ApiSuccessResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ForgotPasswordRequest {
  email: string;
}
export interface verifyOtpRequest {
  email: string;
  otp: number;
}
export interface updatepasswordRequest {
  email: string;
  password: string;
}

export interface AdminProfileUpdateResponse {
  admin: Admin;
}

export interface AdminProfileUpdateRequest {
  profileUrl?: string;
  name?: string;
  adminId: string;
}

export interface UpdateEmailRequest {
  adminId: string;
  oldEmail: string;
  email: string;
}
export interface UpdateEmailResponse {
  admin: Admin;
}
