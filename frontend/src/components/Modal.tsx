import type { ComponentChildren } from "preact";
import { useEffect } from "preact/hooks";

import { useT } from "../lib/i18n";

export function Modal({
  title,
  onClose,
  children,
  actions,
}: {
  title: string;
  onClose: () => void;
  children: ComponentChildren;
  actions?: ComponentChildren;
}) {
  const t = useT();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div class="modal-backdrop" onClick={onClose}>
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <header class="modal-head">
          <h2>{title}</h2>
          <button class="icon-btn" aria-label={t("common.closeDialog")} onClick={onClose}>
            ×
          </button>
        </header>
        <div class="modal-body">{children}</div>
        {actions ? <footer class="modal-actions">{actions}</footer> : null}
      </div>
    </div>
  );
}
