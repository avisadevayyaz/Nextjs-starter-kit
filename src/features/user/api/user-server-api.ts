import type { ApiSuccessResponse } from "@/features/auth/types/types";
import type { getUsersRequest, UserResponse, } from "../types/types";
import { serverRequest } from "@/lib/server-api-client";
import { userRoutes } from "./routes";

export const userServerApi = {
  getUsers: async function getUsersServer(
    data: getUsersRequest,
  ): Promise<ApiSuccessResponse<UserResponse>> {
    return serverRequest<ApiSuccessResponse<UserResponse>>(
      userRoutes.getUsers,
      {
        method: "GET",
        requireAuth: true,
      },
    );
  },

};
