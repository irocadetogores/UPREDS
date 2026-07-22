"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { connectSocialAccountAction, type ConnectAccountState } from "@/server/actions/social-accounts";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Label, Input, Select } from "@/components/ui/Input";
import { NETWORK_LABELS } from "@/components/ui/NetworkBadge";

const initialState: ConnectAccountState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Conectando..." : "Conectar cuenta"}
    </Button>
  );
}

export function ConnectAccountModal() {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useFormState(connectSocialAccountAction, initialState);

  useEffect(() => {
    if (state.success) setOpen(false);
  }, [state.success]);

  return (
    <>
      <Button onClick={() => setOpen(true)}>+ Conectar cuenta</Button>

      <Modal open={open} onClose={() => setOpen(false)} title="Conectar red social (modo demo)">
        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          Esta conexión crea una cuenta de demostración con datos de ejemplo. Para conectar cuentas reales necesitas
          configurar el acceso OAuth de cada plataforma (ver README).
        </p>
        <form action={formAction} className="space-y-4">
          <div>
            <Label htmlFor="network">Red social</Label>
            <Select id="network" name="network" defaultValue="INSTAGRAM">
              {Object.entries(NETWORK_LABELS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="displayName">Nombre a mostrar</Label>
            <Input id="displayName" name="displayName" placeholder="Mi Empresa" required />
          </div>
          <div>
            <Label htmlFor="handle">Usuario / handle</Label>
            <Input id="handle" name="handle" placeholder="@miempresa" required />
          </div>

          {state.error && <p className="text-sm text-red-600">{state.error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <SubmitButton />
          </div>
        </form>
      </Modal>
    </>
  );
}
