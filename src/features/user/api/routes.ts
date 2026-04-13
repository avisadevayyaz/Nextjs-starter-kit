const AUTH_API_PREFIX = "/admin/api/v1/user";

export const userRoutes = {
  getUsers: `${AUTH_API_PREFIX}/get_users`,
  userBan: `${AUTH_API_PREFIX}/update_user`,
};
