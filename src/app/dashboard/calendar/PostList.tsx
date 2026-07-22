"use client";

import { useTransition } from "react";
import { deletePostAction } from "@/server/actions/posts";
import { Badge } from "@/components/ui/Badge";
import { NetworkBadge, type NetworkId } from "@/components/ui/NetworkBadge";
import { formatDateTime } from "@/lib/utils";

interface PostItem {
  id: string;
  content: string;
  status: string;
  scheduledAt: Date | null;
  publishedAt: Date | null;
  targets: { id: string; socialAccount: { network: string } }[];
}

const STATUS_TONE: Record<string, "neutral" | "success" | "warning" | "danger" | "info"> = {
  DRAFT: "neutral",
  SCHEDULED: "info",
  PUBLISHED: "success",
  FAILED: "danger",
};

const STATUS_LABEL: Record<string, string> = {
  DRAFT: "Borrador",
  SCHEDULED: "Programada",
  PUBLISHED: "Publicada",
  FAILED: "Fallida",
};

export function PostList({ posts }: { posts: PostItem[] }) {
  const [isPending, startTransition] = useTransition();

  if (posts.length === 0) {
    return <p className="py-8 text-center text-sm text-slate-400">No hay publicaciones en esta vista.</p>;
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {posts.map((post) => (
        <li key={post.id} className="flex items-start justify-between gap-4 py-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Badge tone={STATUS_TONE[post.status] ?? "neutral"}>{STATUS_LABEL[post.status] ?? post.status}</Badge>
              <span className="text-xs text-slate-400">
                {formatDateTime(post.scheduledAt ?? post.publishedAt ?? new Date())}
              </span>
            </div>
            <p className="mt-1.5 truncate text-sm text-slate-800 dark:text-slate-200">{post.content}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {post.targets.map((t) => (
                <NetworkBadge key={t.id} network={t.socialAccount.network as NetworkId} />
              ))}
            </div>
          </div>
          <button
            disabled={isPending}
            onClick={() => startTransition(() => deletePostAction(post.id))}
            className="shrink-0 text-xs font-medium text-slate-400 hover:text-red-600 disabled:opacity-50"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}
