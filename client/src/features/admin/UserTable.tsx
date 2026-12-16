import { formatDate } from "@/utils/format";
import type { AdminUser } from "./types";

export default function UserTable({ users }: { users: AdminUser[] }) {
    return (
        <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
            <tr>
                <th className="py-3 font-normal">Name</th>
                <th className="py-3 font-normal">Email</th>
                <th className="py-3 font-normal">Role</th>
                <th className="py-3 font-normal">Joined</th>
            </tr>
            </thead>
            <tbody>
            {users.map((user) => (
                <tr key={user.id} className="border-b border-soft">
                    <td className="py-3">{user.firstName} {user.lastName}</td>
                    <td className="py-3">{user.email}</td>
                    <td className="py-3">{user.role}</td>
                    <td className="py-3">{formatDate(user.createdAt)}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
