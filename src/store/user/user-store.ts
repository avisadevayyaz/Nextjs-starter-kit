import type { ApiSuccessResponse } from "@/features/auth/types/types";
import {
  User,
  UserResponse,
  userisbanRequest,
  getUsersRequest,
} from "@/features/user/types/types";
import userApi from "@/features/user/api/api";
import { persist } from "zustand/middleware";
import { create } from "zustand";

export interface UserState {
  users: User[];
  user: User[];
  totalDocuments: number;
  totalPages: number;
  currentPage: number;
  userLoading: boolean;
  error: string | null;
  banLoading: boolean;
  banError: string | null;
  getUsers: (data: getUsersRequest) => Promise<void>;
  userIsban: (data: userisbanRequest) => Promise<void>;
  setInitialUsers: (payload: {
    totalDocuments: number;
    currentPage: number;
    totalPages: number;
    users: User[];
  }) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: [],
      user: [],
      totalDocuments: 0,
      totalPages: 0,
      currentPage: 0,
      userLoading: false,
      error: null,
      banLoading: false,
      banError: null,

      setInitialUsers: ({ users, totalDocuments, totalPages, currentPage }) =>
        set({
          totalDocuments,
          currentPage,
          totalPages,
          users,
        }),

      getUsers: async (data: getUsersRequest): Promise<void> => {
        set({ userLoading: true, error: null });
        try {
          const response: ApiSuccessResponse<UserResponse> =
            await userApi.getUsers(data);
          set({
            users: response.data.user,
            totalDocuments: response.data.totalDocuments,
            totalPages: response.data.totalPages,
            currentPage: response.data.currentPage,
            userLoading: false,
          });
        } catch (error) {
          set({ userLoading: false, error: "Get users failed." });
          throw error;
        }
      },

      userIsban: async (data: userisbanRequest): Promise<void> => {
        set({ banLoading: true, banError: null });
        try {
          const response: ApiSuccessResponse<UserResponse> =
            await userApi.userIsBan(data);

          const currentState = get();
          const updatedUsers = currentState.users.map((user) =>
            user._id === data.userId ? { ...user, isBan: data.isBan } : user,
          );

          set({
            users: updatedUsers,
            banLoading: false,
            banError: null,
          });
        } catch (error) {
          set({
            banLoading: false,
            banError: "Ban action failed.",
          });
          throw error;
        }
      },
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        users: state.users,
      }),
    },
  ),
);
