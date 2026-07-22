"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateOrganizationAction, type OrganizationFormState } from "@/server/actions/organization";
import { Input, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: OrganizationFormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Guardando..." : "Guardar cambios"}
    </Button>
  );
}

export function OrganizationForm({ name, canEdit }: { name: string; canEdit: boolean }) {
  const [state, formAction] = useFormState(updateOrganizationAction, initialState);

  return (
    <form action={formAction} className="max-w-sm space-y-4">
      <div>
        <Label htmlFor="name">Nombre de la organización</Label>
        <Input id="name" name="name" defaultValue={name} disabled={!canEdit} required />
      </div>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-600">Guardado correctamente.</p>}
      {canEdit && <SubmitButton />}
    </form>
  );
}
