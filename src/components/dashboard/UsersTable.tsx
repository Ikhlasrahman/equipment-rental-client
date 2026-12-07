"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyBox, ErrorBox, LoadingRows, TableCard } from "@/components/dashboard/DataState";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { formatDate } from "@/lib/equipment";
import type { Role } from "@/lib/session";

type User = { _id: string; name: string; email: string; role: Role; image?: string; createdAt: string };
const ROLES: Role[] = ["customer", "owner", "admin"];

export function UsersTable() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [search, setSearch] = useState("");
  const { data, isPending, error } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: () => apiFetch<User[]>("/admin/users"),
  });

  const changeRole = useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) =>
      apiFetch<User>(`/admin/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) }),
    onSuccess: (user) => {
      toast.success(`${user.name} is now ${user.role === "admin" ? "an" : "a"} ${user.role}`);
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError: (err) => toast.error(err.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => apiFetch(`/admin/users/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("User deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError: (err) => toast.error(err.message),
  });

  if (isPending) return <LoadingRows />;
  if (error) return <ErrorBox message={error.message} />;

  const term = search.trim().toLowerCase();
  const users = term ? data.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(term)) : data;

  return (
    <div className="space-y-4">
      <label className="block max-w-sm">
        <span className="sr-only">Search users</span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="h-12 w-full rounded-2xl bg-white px-4 ring-1 ring-primary/15 outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </label>
      {users.length === 0 ? (
        <EmptyBox>No users match “{search}”.</EmptyBox>
      ) : (
        <TableCard>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const isMe = user._id === session?.user.id;
                return (
                  <TableRow key={user._id}>
                    <TableCell>
                      <div className="flex w-max items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={user.image || undefined} alt="" />
                          <AvatarFallback className="bg-accent font-semibold text-primary">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="font-semibold">
                          {user.name} {isMe && <span className="text-sm font-normal text-muted-foreground">(you)</span>}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <label className="sr-only" htmlFor={`role-${user._id}`}>
                        Role of {user.name}
                      </label>
                      <select
                        id={`role-${user._id}`}
                        value={user.role}
                        disabled={isMe || changeRole.isPending}
                        onChange={(e) => changeRole.mutate({ id: user._id, role: e.target.value as Role })}
                        className="h-9 rounded-full bg-white px-3 text-sm capitalize ring-1 ring-primary/15 disabled:opacity-60"
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{formatDate(user.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="outline" className="rounded-full text-destructive" disabled={isMe || remove.isPending}>
                            Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete {user.name}?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Their account, logins and favorites are removed for good. Their bookings stay in the records.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Keep</AlertDialogCancel>
                            <AlertDialogAction variant="destructive" onClick={() => remove.mutate(user._id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableCard>
      )}
    </div>
  );
}
