import { useUserStore } from "./user-store";


export const selectTotalDocuments = () => useUserStore((state) => state.totalDocuments);
export const selectInitialUsers = () =>useUserStore((state) => state.setInitialUsers);
export const selectUserLoading = () => useUserStore((state) => state.userLoading);
export const selectTotalPages = () => useUserStore((state) => state.totalPages);
export const selectCurrentPage = () => useUserStore((state) => state.currentPage);
export const selectBanLoading = () => useUserStore((state) => state.banLoading);
export const selectUserIsban = () => useUserStore((state) => state.userIsban);
export const selectGetUsers = () => useUserStore((state) => state.getUsers);
export const selectBanError = () => useUserStore((state) => state.banError);
export const selectUserError = () => useUserStore((state) => state.error);
export const selectUsers = () => useUserStore((state) => state.users);
