import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export function AppModal({
  title,
  description,
  onClose,
  children,
  wide = false,
  locked = false,
}: {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  locked?: boolean;
}) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !locked && onClose()}>
      <section className={`modal-sheet${wide ? " modal-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-handle" />
        <header className="modal-heading">
          <div>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
          </div>
          {!locked && <button className="icon-button modal-close" onClick={onClose} aria-label="Cerrar ventana"><X size={19} /></button>}
        </header>
        {children}
      </section>
    </div>
  );
}

export function Field({
  label,
  helper,
  children,
}: {
  label: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {helper && <span className="field-helper">{helper}</span>}
    </label>
  );
}

export function MoneyInput({
  name,
  defaultValue,
  value,
  onChange,
  min,
  required,
  autoFocus,
  placeholder,
}: {
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  min?: string;
  required?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="money-input-wrap">
      <input
        className="input-control money-input tabular-nums"
        name={name}
        type="number"
        inputMode="numeric"
        min={min ?? "0"}
        step="1"
        value={value}
        defaultValue={defaultValue}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        required={required}
        autoFocus={autoFocus}
        placeholder={placeholder}
      />
      <span>CUP</span>
    </div>
  );
}
