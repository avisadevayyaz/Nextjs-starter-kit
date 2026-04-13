"use client";

import { selectCurrentPage, selectGetUsers, selectTotalDocuments, selectTotalPages, selectUserError, selectUserLoading, selectUsers, selectUserIsban, selectBanLoading, selectInitialUsers } from "@/store/user/user-selectors";
import { getErrorMessage, showErrorToast, showPrimarySuccessToast, } from "@/config/tosterUtils";
import { userisbanRequest, getUsersRequest, User } from "../../types/types";
import ConfirmDialog from "@/components/common/dialogs/ConfirmDialog";
import { selectAuthAdmin } from "@/store/auth/auth-selectors";
import UsersView from "../views/users-view";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

interface UsersContainersProps {
    initialTotalDocuments: number;
    initialCurrentPage: number;
    initialTotalPages: number;
    initialUsers: User[];
}

export default function UsersContainers({
    initialTotalDocuments,
    initialCurrentPage,
    initialTotalPages,
    initialUsers,
}: UsersContainersProps) {

    const [search, setSearch] = useState("");
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [userToDelete, setUserToDelete] = useState<string | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [specificuserId, setSpecificuserId] = useState("")
    const [debouncedSearch] = useDebounce(search, 500);
    const [hasMounted, setHasMounted] = useState(false);
    const totalDocuments = selectTotalDocuments();
    const setInitialUsers = selectInitialUsers();
    const currentPage = selectCurrentPage();
    const userLoading = selectUserLoading();
    const isbanloader = selectBanLoading();
    const totalPages = selectTotalPages();
    const [page, setPage] = useState(1);
    const userIsban = selectUserIsban();
    const userError = selectUserError();
    const getUsers = selectGetUsers();
    const admin = selectAuthAdmin();
    const users = selectUsers();
    const adminId = admin?._id;

    const toggleAll = () => {
        if (selectedIds.size === users.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(users.map((u) => u._id || "")));
        }
    };

    const toggleSelect = (id: string) => {
        const newSelected = new Set(selectedIds);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedIds(newSelected);
    };

    const handleStatusToggle = async (id: string, newIsBan: boolean) => {
        setSpecificuserId(id)
        if (!adminId) return;
        const payload: userisbanRequest = {
            userId: id,
            adminId: adminId,
            isBan: newIsBan,
        };
        try {
            await userIsban(payload);
            showPrimarySuccessToast(
                newIsBan ? "User has been banned!" : "User has been unbanned!"
            );
            setSpecificuserId("")
        } catch (error) {
            setSpecificuserId("")
            showErrorToast(getErrorMessage(error));
        }
    };
    const handleDeleteClick = (id: string) => {
        setUserToDelete(id);
        setIsDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (userToDelete) {
            showPrimarySuccessToast("Delete functionality needs API implementation!");
            setIsDeleteDialogOpen(false);
            setUserToDelete(null);
        }
    };

    useEffect(() => {
        if (initialUsers && initialUsers.length > 0) {
            setInitialUsers({
                totalDocuments: initialTotalDocuments,
                currentPage: initialCurrentPage,
                totalPages: initialTotalPages,
                users: initialUsers,
            });
        }
    }, [
        initialUsers,
        initialTotalDocuments,
        initialTotalPages,
        initialCurrentPage,
        setInitialUsers,
    ]);

    useEffect(() => {
        if (initialUsers && initialUsers.length > 0 && hasMounted === false) {
            setHasMounted(true);
            return;
        }

        const fetchUsers = async (): Promise<void> => {
            try {
                const requestData: getUsersRequest = {
                    page: page ?? 1,
                    limit: 10,
                };
                if (debouncedSearch) {
                    requestData.search = debouncedSearch;
                }
                await getUsers(requestData);
            } catch (error) {
                console.error(error);
                showErrorToast(getErrorMessage(error));
            }
        };

        fetchUsers();
    }, [getUsers, page, debouncedSearch]);

    useEffect(() => {
        setPage(1);
      }, [debouncedSearch]);

    return (
        <>
            <UsersView
                handleStatusToggle={handleStatusToggle}
                onDeleteClick={handleDeleteClick}
                specificuserId={specificuserId}
                toggleSelect={toggleSelect}
                totaluser={totalDocuments}
                onSearchChange={setSearch}
                currentPage={currentPage}
                selectedIds={selectedIds}
                isbanloader={isbanloader}
                isLoading={userLoading}
                totalPages={totalPages}
                onPageChange={setPage}
                toggleAll={toggleAll}
                error={userError}
                search={search}
                user={users}
            />
            <ConfirmDialog
                description="Are you sure you want to delete this user? This action cannot be undone."
                onCancel={() => setIsDeleteDialogOpen(false)}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={handleConfirmDelete}
                confirmButtonText="Delete"
                open={isDeleteDialogOpen}
                cancelButtonText="Cancel"
                title="Confirm Delete"
            />
        </>
    )
}
