import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { contentMode } from "../domain/content/repository";
import type { Theme } from "../features/onboarding/profile";
export function Art({ compact = false }: { compact?: boolean }) {
  return (
    <div className={"art " + (compact ? "compact" : "")}>
      <picture>
        {!compact && (
          <source media="(max-width: 767px)" srcSet="/art/arena-wide.webp" />
        )}
        <Image
          src="/art/arena.webp"
          alt="Gold trophy under violet arena lights"
          width={960}
          height={1200}
          priority
          unoptimized
        />
      </picture>
    </div>
  );
}
export function Avatar({ value, size = 48 }: { value: number; size?: number }) {
  return (
    <Image
      className="avatar"
      unoptimized
      src={"/art/avatar-" + value + ".webp"}
      alt=""
      width={size}
      height={size}
    />
  );
}
export function Notice() {
  return contentMode === "preview" ? (
    <aside className="notice">
      <span />
      Internal preview <i /> Unverified questions
    </aside>
  ) : null;
}
export function ThemeSelect({
  value,
  change,
  disabled,
}: {
  value: Theme;
  change: (theme: Theme) => void;
  disabled: boolean;
}) {
  return (
    <label className="theme">
      <Icon name="sun" size={17} />
      <span className="sr">Theme</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => change(e.target.value as Theme)}
      >
        <option value="dark">Dark</option>
        <option value="light">Light</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}
export function ModeInfo({ bot }: { bot?: boolean }) {
  return (
    <div className={"mode-info " + (bot ? "bot" : "")}>
      <span className="icon-box">
        <Icon name={bot ? "bolt" : "book"} />
      </span>
      <div>
        <strong>{bot ? "Bot Battle" : "Solo Practice"}</strong>
        <small>{bot ? "Seven timed rounds" : "Learn at your pace"}</small>
      </div>
    </div>
  );
}
export function Steps({ step }: { step: number }) {
  return (
    <div className="steps" aria-label={"Step " + step + " of 3"}>
      {["Player", "Interests", "Tutorial"].map((v, i) => (
        <span className={i + 1 <= step ? "on" : ""} key={v}>
          {v}
        </span>
      ))}
    </div>
  );
}
export function ResetDialog({
  close,
  confirm,
}: {
  close: () => void;
  confirm: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="reset-title">
      <h2 id="reset-title">Reset local data?</h2>
      <p>
        Your player, theme and saved progress for this edition will be removed
        from this browser.
      </p>
      <div className="actions">
        <button autoFocus onClick={close}>
          Keep my data
        </button>
        <button className="danger" onClick={confirm}>
          Reset local data
        </button>
      </div>
    </dialog>
  );
}
