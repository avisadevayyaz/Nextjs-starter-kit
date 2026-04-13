import apiClient from "@/lib/api-client";
import { userRoutes } from "./routes";
import { ApiSuccessResponse } from "@/features/auth/types/types";
import {
  User,
  userisbanRequest,
  UserResponse,
  getUsersRequest,
} from "../types/types";

type ApiParams = Record<string, string | number | boolean>;

const userApi = {
  getUsers: async function getUsers(
    data: getUsersRequest,
  ): Promise<ApiSuccessResponse<UserResponse>> {
    return apiClient.get<ApiSuccessResponse<UserResponse>>(
      userRoutes.getUsers,
      data as unknown as ApiParams,
    );
  },

  userIsBan: async function userIsBan(
    data: userisbanRequest,
  ): Promise<ApiSuccessResponse<UserResponse>> {
    return apiClient.post<ApiSuccessResponse<UserResponse>>(
      userRoutes.userBan,
      data,
    );
  },
};

export default userApi;
