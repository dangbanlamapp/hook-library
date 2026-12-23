import s from "./library.module.css";

// Stops and starts the preview loops of a whole grid.
export default function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button type="button" className={s.pause} onClick={onToggle}>
      {paused ? (
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5.5v9l7-4.5z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="4.5" width="1.5" height="11" fill="currentColor" /><rect x="12.5" y="4.5" width="1.5" height="11" fill="currentColor" /></svg>
      )}
      {paused ? "Play previews" : "Pause previews"}
    </button>
  );
}
