import UsersContainers from "@/features/user/components/containers/users-containers";
import { userServerApi } from "@/features/user/api/user-server-api";
import { serverFetch } from "@/lib/server-fetch";

export default async function UsersPage(): Promise<React.ReactNode> {

  const initialData = await serverFetch(userServerApi.getUsers, {
    page: 1,
    limit: 10,
  });

  return (
    <UsersContainers
      initialTotalDocuments={initialData?.data?.totalDocuments ?? 0}
      initialCurrentPage={initialData?.data?.currentPage ?? 1}
      initialTotalPages={initialData?.data?.totalPages ?? 0}
      initialUsers={initialData?.data?.user ?? []}
    />
  )
}