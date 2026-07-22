"use client";

import { useTransition } from "react";
import { removeMemberAction } from "@/server/actions/team";
import { Badge } from "@/components/ui/Badge";
import { Tr, Td } from "@/components/ui/Table";

interface Member {
  id: string;
  role: string;
  user: { name: string | null; email: string };
}

export function MemberRow({ member, canManage }: { member: Member; canManage: boolean }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Tr>
      <Td className="font-medium text-slate-900 dark:text-white">{member.user.name ?? "—"}</Td>
      <Td>{member.user.email}</Td>
      <Td>
        <Badge tone={member.role === "OWNER" ? "info" : "neutral"}>{member.role}</Badge>
      </Td>
      <Td>
        {canManage && member.role !== "OWNER" && (
          <button
            disabled={isPending}
            onClick={() => startTransition(() => removeMemberAction(member.id))}
            className="text-xs font-medium text-slate-400 hover:text-red-600 disabled:opacity-50"
          >
            Quitar
          </button>
        )}
      </Td>
    </Tr>
  );
}
