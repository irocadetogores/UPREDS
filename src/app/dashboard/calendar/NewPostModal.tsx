"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createPostAction, type PostFormState } from "@/server/actions/posts";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Label, Textarea, Input } from "@/components/ui/Input";
import { NetworkBadge, type NetworkId } from "@/components/ui/NetworkBadge";
import { cn } from "@/lib/utils";

interface SocialAccountOption {
  id: string;
  network: NetworkId;
  displayName: string;
  handle: string;
}

const initialState: PostFormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Programando..." : "Programar publicación"}
    </Button>
  );
}

export function NewPostModal({ accounts }: { accounts: SocialAccountOption[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [state, formAction] = useFormState(createPostAction, initialState);

  useEffect(() => {
    if (state.success) {
      setOpen(false);
      setSelected([]);
    }
  }, [state.success]);

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>+ Nueva publicación</Button>

      <Modal open={open} onClose={() => setOpen(false)} title="Programar publicación">
        {accounts.length === 0 ? (
          <p className="text-sm text-slate-500">
            Conecta al menos una red social antes de programar publicaciones.
          </p>
        ) : (
          <form action={formAction} className="space-y-4">
            <div>
              <Label htmlFor="content">Contenido</Label>
              <Textarea id="content" name="content" rows={4} placeholder="¿Qué quieres publicar?" required />
            </div>

            <div>
              <Label>Redes sociales</Label>
              <div className="flex flex-wrap gap-2">
                {accounts.map((account) => (
                  <button
                    type="button"
                    key={account.id}
                    onClick={() => toggle(account.id)}
                    className={cn(
                      "rounded-full border px-1 transition-colors",
                      selected.includes(account.id)
                        ? "border-brand-500 ring-2 ring-brand-100 dark:ring-brand-900/40"
                        : "border-transparent"
                    )}
                  >
                    <NetworkBadge network={account.network} />
                  </button>
                ))}
              </div>
              {selected.map((id) => (
                <input key={id} type="hidden" name="socialAccountIds" value={id} />
              ))}
            </div>

            <div>
              <Label htmlFor="scheduledAt">Fecha y hora</Label>
              <Input id="scheduledAt" name="scheduledAt" type="datetime-local" required />
            </div>

            {state.error && <p className="text-sm text-red-600">{state.error}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <SubmitButton />
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
