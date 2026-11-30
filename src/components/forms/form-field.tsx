import type { ReactNode } from "react";

export function FormField({ id, label, required = false, error, className = "", children }: { id: string; label: string; required?: boolean; error?: string; className?: string; children: ReactNode }) {
  return <div className={`form-field ${className}`}><label id={`${id}-label`} htmlFor={id}>{label}{required ? <span aria-hidden="true"> *</span> : <span className="optional"> (optional)</span>}</label>{children}{error && <p className="field-error" id={`${id}-error`}>{error}</p>}</div>;
}

export function FormFeedback({ state, message }: { state: "pending" | "success" | "error" | "notice"; message: string }) {
  return <p className={`form-feedback form-feedback--${state}`} role={state === "error" ? "alert" : "status"} aria-live={state === "error" ? "assertive" : "polite"} aria-busy={state === "pending"}>{message}</p>;
}
