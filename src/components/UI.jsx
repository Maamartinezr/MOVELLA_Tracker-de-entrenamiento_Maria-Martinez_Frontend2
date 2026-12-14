import { localDate } from "../storage";
import {
  Heart,
  Clock3,
  ArrowUpRight,
  X,
  Check,
  CalendarPlus,
  Dumbbell,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Art } from "./Art";
export function Logo({ compact = false }) {
  return (
    <span className="brand">
      <img src="/mark.svg" alt="" width="40" height="40" />
      {!compact && (
        <span>
          MOVELLA<small>MOVE · STRENGTHEN · EVOLVE</small>
        </span>
      )}
    </span>
  );
}
export function WorkoutCard({ workout, favorite, onFavorite, onOpen }) {
  return (
    <article className="workout-card">
      <div className={"card-art " + workout.color}>
        <Art pose={workout.art} />
        <span className="art-label">EN CASA · A TU RITMO</span>
        <button
          type="button"
          className={"favorite icon-button " + (favorite ? "is-favorite" : "")}
          aria-label={
            (favorite ? "Quitar de favoritos: " : "Guardar en favoritos: ") +
            workout.title
          }
          aria-pressed={favorite}
          onClick={() => onFavorite(workout.id)}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-content">
        <div className="card-badges">
          <span
            className={
              "badge " +
              (workout.discipline === "Pilates" ? "violet" : "yellow")
            }
          >
            {workout.discipline}
          </span>
          <span className="level">{workout.level}</span>
          {workout.extra && (
            <span className="badge extra-badge">Extra · +20 min</span>
          )}
        </div>
        <h3>{workout.title}</h3>
        <p>{workout.focus}</p>
        <div className="card-bottom">
          <span>
            <Clock3 size={15} />
            {workout.duration} min <i>·</i> {workout.category}
          </span>
          <button
            className="round-link"
            aria-label={"Ver " + workout.title}
            onClick={() => onOpen(workout.id)}
          >
            <ArrowUpRight size={21} />
          </button>
        </div>
      </div>
    </article>
  );
}
export function Dialog({ title, onClose, children, wide = false }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={"dialog " + (wide ? "wide" : "")}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className="dialog-header">
        <h2 id="dialog-title">{title}</h2>
        <button
          className="icon-button"
          aria-label="Cerrar ventana"
          onClick={onClose}
        >
          <X />
        </button>
      </header>
      {children}
    </dialog>
  );
}
export function Empty({ title, children, action, onAction }) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Dumbbell size={28} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      {action && (
        <button className="button secondary" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}
export function PlanForm({ workout, onSave }) {
  const input = useRef(null);
  return (
    <form
      className="plan-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(workout.id, input.current.value);
      }}
    >
      <label htmlFor="plan-date">¿Cuándo te mueves?</label>
      <div>
        <input
          ref={input}
          id="plan-date"
          type="date"
          required
          min={localDate()}
          defaultValue={localDate()}
        />
        <button className="button secondary" type="submit">
          <CalendarPlus size={16} />
          Agregar al plan
        </button>
      </div>
    </form>
  );
}
export function Notice({ children }) {
  return (
    <div className="notice">
      <Check size={17} />
      {children}
    </div>
  );
}
