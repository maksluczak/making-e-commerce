"use client";

import { useCallback, useState } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";
import { getAdminUsers } from "@/features/admin/adminApi";
import UserTable from "@/features/admin/UserTable";
import { useFetch } from "@/hooks/useFetch";

export default function AdminUsersPage() {
    const [page, setPage] = useState(1);
    const loadUsers = useCallback(() => getAdminUsers(page), [page]);
    const { data, error, isLoading } = useFetch(loadUsers);

    return (
        <>
            <PageHeader title="Users" subtitle={data ? `${data.totalCount} account(s)` : undefined} />
            {isLoading && <Spinner />}
            <ErrorMessage message={error} />
            {data && (
                <>
                    <UserTable users={data.items} />
                    <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
                </>
            )}
        </>
    );
}
