import { useState, type FormEvent } from "react";
import { ShieldCheck, UserRound, KeyRound, CircleAlert, Check } from "lucide-react";
import { AppModal, Field } from "./ui";
import { BRAND_NAME, DEFAULT_PIN } from "./lib/constants";
import { verifyPin } from "./lib/security";
import type { Settings, UserRole } from "./lib/types";

export function RolePicker({
  settings,
  onRole,
}: {
  settings: Settings | null;
  onRole: (role: UserRole, pin?: string) => void;
}) {
  const [modal, setModal] = useState<"owner-pin" | "force-pin" | null>(null);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [busy, setBusy] = useState(false);
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [forceError, setForceError] = useState("");

  async function tryOwner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!settings) return;
    setBusy(true);
    try {
      const ok = await verifyPin(pinInput, settings.owner_pin_hash);
      if (!ok) {
        setPinError("El PIN no coincide. Intentalo de nuevo.");
        return;
      }
      const isDefault = await verifyPin(DEFAULT_PIN, settings.owner_pin_hash);
      if (isDefault) {
        setModal("force-pin");
        setNewPin("");
        setConfirmPin("");
        setForceError("");
        return;
      }
      setModal(null);
      onRole("OWNER", pinInput);
    } finally {
      setBusy(false);
    }
  }

  async function saveForcedPin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPin !== confirmPin) {
      setForceError("Los PIN no coinciden.");
      return;
    }
    if (!/^\d{4,8}$/.test(newPin)) {
      setForceError("El PIN debe tener entre 4 y 8 digitos.");
      return;
    }
    if (newPin === DEFAULT_PIN) {
      setForceError("No puedes usar el PIN por defecto. Elige otro.");
      return;
    }
    setModal(null);
    onRole("OWNER", newPin);
  }

  return (
    <div className="role-picker">
      <div className="role-picker-top">
        <span className="role-picker-brand">{BRAND_NAME}</span>
      </div>

      <div className="role-picker-body">
        <h1>¿Como vas a entrar?</h1>
        <p>Elige tu rol para esta sesion. Al cerrar la app se volvera a preguntar.</p>

        <div className="role-cards">
          <button className="role-card role-card-owner" onClick={() => { setPinInput(""); setPinError(""); setModal("owner-pin"); }}>
            <span className="role-card-icon"><ShieldCheck size={26} /></span>
            <strong>Soy Dueño</strong>
            <small>Acceso completo. Requiere PIN.</small>
          </button>

          <button className="role-card role-card-employee" onClick={() => onRole("EMPLOYEE")}>
            <span className="role-card-icon"><UserRound size={26} /></span>
            <strong>Soy Empleado</strong>
            <small>Vender, inventario y turnos.</small>
          </button>
        </div>
      </div>

      {modal === "owner-pin" && (
        <AppModal
          title="Acceso de dueño"
          description="Ingresa el PIN local para entrar como dueño."
          onClose={() => setModal(null)}
          locked={busy}
        >
          <form className="modal-form" onSubmit={(event) => void tryOwner(event)}>
            <div className="pin-emblem"><KeyRound size={22} /></div>
            <Field label="PIN del dueño" helper="Entre 4 y 8 digitos.">
              <input
                autoFocus
                className="input-control pin-input"
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4,8}"
                maxLength={8}
                value={pinInput}
                onChange={(event) => setPinInput(event.target.value.replace(/\D/g, ""))}
                required
              />
            </Field>
            {pinError && <div className="form-error"><CircleAlert size={15} />{pinError}</div>}
            <div className="modal-actions">
              <button className="button button-outline" type="button" onClick={() => setModal(null)}>Cancelar</button>
              <button className="button button-dark" type="submit" disabled={busy}>
                <ShieldCheck size={16} /> Entrar como dueño
              </button>
            </div>
          </form>
        </AppModal>
      )}

      {modal === "force-pin" && (
        <AppModal
          title="Cambia tu PIN"
          description="Estas usando el PIN por defecto. Elige uno nuevo para proteger tu negocio."
          onClose={() => setModal(null)}
          locked={busy}
        >
          <form className="modal-form" onSubmit={(event) => void saveForcedPin(event)}>
            <div className="pin-emblem"><KeyRound size={22} /></div>
            <Field label="Nuevo PIN" helper="Entre 4 y 8 digitos. No uses 2468.">
              <input
                autoFocus
                className="input-control pin-input"
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4,8}"
                maxLength={8}
                value={newPin}
                onChange={(event) => setNewPin(event.target.value.replace(/\D/g, ""))}
                required
              />
            </Field>
            <Field label="Repetir PIN">
              <input
                className="input-control pin-input"
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4,8}"
                maxLength={8}
                value={confirmPin}
                onChange={(event) => setConfirmPin(event.target.value.replace(/\D/g, ""))}
                required
              />
            </Field>
            {forceError && <div className="form-error"><CircleAlert size={15} />{forceError}</div>}
            <div className="modal-actions">
              <button className="button button-outline" type="button" onClick={() => setModal(null)}>Cancelar</button>
              <button className="button button-dark" type="submit" disabled={busy}>
                <Check size={16} /> Guardar PIN y entrar
              </button>
            </div>
          </form>
        </AppModal>
      )}
    </div>
  );
}
