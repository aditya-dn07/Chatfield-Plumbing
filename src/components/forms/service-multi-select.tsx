"use client";

import { useEffect, useRef, useState } from "react";
import { Chevron } from "@/components/visuals/icons";
import { serviceOptions } from "@/lib/forms/enquiry";

export function ServiceMultiSelect({ id, error }: { id: string; error?: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const value = selected.length === 0 ? "Please select" : selected.join(", ");

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return <div className="service-multi-select" ref={root}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={(event) => { if (event.key === "Escape" && open) { event.preventDefault(); event.stopPropagation(); close(); } }}>
    <button id={id} type="button" className="service-multi-trigger" ref={trigger} aria-expanded={open} aria-controls={`${id}-options`}
      aria-labelledby={`${id}-label ${id}-value`} aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`} aria-invalid={error ? true : undefined}
      onClick={() => setOpen((value) => !value)}
      onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); setOpen(true); requestAnimationFrame(() => panel.current?.querySelector("input")?.focus()); } }}>
      <span id={`${id}-value`} className="service-multi-value" title={selected.join(", ")}>{value}</span><Chevron/>
    </button>
    <span id={`${id}-hint`} className="sr-only">Choose one or more services. Use Tab to move and Space to select.</span>
    <div id={`${id}-options`} className="service-multi-panel" ref={panel} hidden={!open} role="group" aria-labelledby={`${id}-label`}>
      <p className="service-multi-hint">Choose one or more services</p>
      {serviceOptions.map((option, index) => <label className="service-multi-option" htmlFor={`${id}-option-${index}`} key={option}
        onPointerDown={(event) => {
          const checkbox = event.currentTarget.querySelector("input");
          if (event.target !== checkbox) {
            // Keep focus in the dropdown until native label activation toggles it.
            event.preventDefault();
            checkbox?.focus();
          }
        }}>
        <input id={`${id}-option-${index}`} type="checkbox" name="service" value={option} checked={selected.includes(option)} onChange={(event) => {
          const checked = event.currentTarget.checked;
          setSelected((values) => checked ? [...values, option] : values.filter((value) => value !== option));
        }}/><span>{option}</span>
      </label>)}
    </div>
  </div>;
}
