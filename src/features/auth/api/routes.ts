const AUTH_API_PREFIX = "/admin/api/v1/auth";
const COMMON_API_PREFIX = `/common/api/v1`;
export const authRoutes = {
  adminprofielupdtae: `${AUTH_API_PREFIX}/update_admin`,
  updatepassword: `${AUTH_API_PREFIX}/update_password`,
  uploadimages: `${COMMON_API_PREFIX}/s3/upload_file`,
  forgotPassword: `${AUTH_API_PREFIX}/send_otp`,
  verifyotp: `${AUTH_API_PREFIX}/verify_otp`,
  email: `${AUTH_API_PREFIX}/update_email`,
  login: `${AUTH_API_PREFIX}/login`,
};
export const refreshTokenRoute = `${COMMON_API_PREFIX}/refresh_token`;
