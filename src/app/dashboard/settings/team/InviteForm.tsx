"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { inviteMemberAction, type InviteState } from "@/server/actions/team";
import { Input, Label, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: InviteState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Enviando..." : "Invitar"}
    </Button>
  );
}

export function InviteForm() {
  const [state, formAction] = useFormState(inviteMemberAction, initialState);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [state.inviteUrl]);

  return (
    <div>
      <form action={formAction} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="companero@empresa.com" required />
        </div>
        <div className="w-full sm:w-40">
          <Label htmlFor="role">Rol</Label>
          <Select id="role" name="role" defaultValue="EDITOR">
            <option value="ADMIN">Administrador</option>
            <option value="EDITOR">Editor</option>
            <option value="VIEWER">Visor</option>
          </Select>
        </div>
        <SubmitButton />
      </form>

      {state.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}

      {state.inviteUrl && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800">
          <span className="truncate text-slate-600 dark:text-slate-300">{state.inviteUrl}</span>
          <button
            type="button"
            className="shrink-0 font-medium text-brand-600 dark:text-brand-400"
            onClick={() => {
              navigator.clipboard.writeText(state.inviteUrl!);
              setCopied(true);
            }}
          >
            {copied ? "Copiado" : "Copiar"}
          </button>
        </div>
      )}
    </div>
  );
}
