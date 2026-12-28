"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string; hint: string };

const OPTIONS: Option[] = [
  ...services.map((s) => ({ value: s.name, label: s.name, hint: s.category })),
  { value: "Other", label: "Something else", hint: "Tell us below" },
];

/**
 * Custom single-select following the WAI-ARIA "select-only combobox" pattern.
 * Submits through a hidden input named `name`, so it works with the existing Server Action.
 */
export function ServiceSelect({
  id,
  name,
  defaultValue = "",
  className,
}: {
  id: string;
  name: string;
  defaultValue?: string;
  className?: string;
}) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: "", timer: 0 });

  const selectedIndex = OPTIONS.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? OPTIONS[selectedIndex] : null;

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the highlighted option scrolled into view.
  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, listId]);

  function openList(index = selectedIndex >= 0 ? selectedIndex : 0) {
    setActive(index);
    setOpen(true);
  }

  function choose(index: number) {
    setValue(OPTIONS[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = OPTIONS.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setActive((i) => Math.min(last, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setActive((i) => Math.max(0, i - 1));
        return;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        return;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        return;
      case "Tab":
        if (open) setOpen(false);
        return;
    }
    // Type-to-jump: match the start of an option label.
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const t = typeahead.current;
      window.clearTimeout(t.timer);
      t.text += e.key.toLowerCase();
      t.timer = window.setTimeout(() => (t.text = ""), 600);
      const match = OPTIONS.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (match >= 0) {
        if (open) setActive(match);
        else setValue(OPTIONS[match].value);
      }
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          "mt-2 flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-sm outline-none transition-colors",
          open ? "border-brand-500 ring-2 ring-brand-500/20" : "border-line hover:border-ink/30",
          "focus-visible:border-brand-500 focus-visible:ring-2 focus-visible:ring-brand-500/20",
        )}
      >
        <span className={cn("truncate", !selected && "text-muted/80")}>
          {selected ? selected.label : "Select a service"}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-muted">
          <ChevronDown aria-hidden className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 origin-top overflow-y-auto rounded-2xl bg-white p-1.5 shadow-xl shadow-ink/10 ring-1 ring-line"
          >
            {OPTIONS.map((o, i) => {
              const isSelected = o.value === value;
              const isActive = i === active;
              return (
                <li
                  key={o.value}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={isSelected}
                  onPointerEnter={() => setActive(i)}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                    isActive ? "bg-brand-50" : "bg-transparent",
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm", isSelected && "font-medium text-brand-700")}>{o.label}</span>
                    <span className="mt-0.5 block font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                      {o.hint}
                    </span>
                  </span>
                  <Check
                    aria-hidden
                    className={cn("size-4 shrink-0 text-brand-500 transition-opacity", isSelected ? "opacity-100" : "opacity-0")}
                  />
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
