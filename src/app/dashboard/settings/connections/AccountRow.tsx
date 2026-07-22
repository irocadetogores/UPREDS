"use client";

import { useTransition } from "react";
import { disconnectSocialAccountAction } from "@/server/actions/social-accounts";
import { Badge } from "@/components/ui/Badge";
import { NetworkBadge, type NetworkId } from "@/components/ui/NetworkBadge";
import { Card, CardContent } from "@/components/ui/Card";

interface Account {
  id: string;
  network: string;
  handle: string;
  displayName: string;
  connected: boolean;
}

export function AccountRow({ account }: { account: Account }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Card>
      <CardContent className="flex items-center justify-between pt-5">
        <div className="flex items-center gap-3">
          <NetworkBadge network={account.network as NetworkId} />
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{account.displayName}</p>
            <p className="text-xs text-slate-400">{account.handle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge tone={account.connected ? "success" : "neutral"}>
            {account.connected ? "Conectada" : "Desconectada"}
          </Badge>
          {account.connected && (
            <button
              disabled={isPending}
              onClick={() => startTransition(() => disconnectSocialAccountAction(account.id))}
              className="text-xs font-medium text-slate-400 hover:text-red-600 disabled:opacity-50"
            >
              Desconectar
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
