import { Activity, Clock3, Target, CalendarDays } from "lucide-react";
import { statistics } from "../storage";
import { Empty } from "./UI";
export default function Progress({ state, period, onPeriod, onExplore }) {
  const stats = statistics(state.sessions, new Date(), period);
  const max = Math.max(
    30,
    ...stats.bars.flatMap((item) => [item.Pilates, item.Calistenia]),
  );
  return (
    <>
      <div className="section-heading">
        <div>
          <p className="eyebrow">CADA PASO CUENTA</p>
          <h1>Tu constancia se ve.</h1>
          <p>Tu progreso va más allá de los números.</p>
        </div>
        <select
          aria-label="Período del progreso"
          value={period}
          onChange={(event) => onPeriod(event.target.value)}
        >
          <option value="month">Este mes</option>
          <option value="week">Esta semana</option>
        </select>
      </div>
      <div className="stats-grid">
        {[
          [Activity, stats.total, "Entrenamientos"],
          [Clock3, stats.minutes + " min", "Tiempo activo"],
          [
            Target,
            Math.min(100, Math.round((stats.weekly / state.goal) * 100)) + "%",
            "Meta de esta semana",
          ],
          [CalendarDays, stats.activeDays, "Días activos"],
        ].map(([Icon, value, label]) => (
          <div className="stat-box" key={label}>
            <Icon size={20} />
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="progress-layout">
        <section className="panel">
          <h2>Actividad semanal</h2>
          <p className="muted">Minutos activos · últimas cuatro semanas</p>
          <div
            className="chart"
            role="img"
            aria-label={stats.bars
              .map(
                (item) =>
                  item.label +
                  ": Pilates " +
                  item.Pilates +
                  " min, Calistenia " +
                  item.Calistenia +
                  " min",
              )
              .join("; ")}
          >
            {stats.bars.map((item) => (
              <div className="chart-group" key={item.label}>
                <div className="bar-pair">
                  <div
                    className="bar pilates-bar"
                    style={{ height: (item.Pilates / max) * 140 }}
                  />
                  <div
                    className="bar calistenia-bar"
                    style={{ height: (item.Calistenia / max) * 140 }}
                  />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span>
              <i />
              Pilates
            </span>
            <span>
              <i />
              Calistenia
            </span>
          </div>
        </section>
        <section className="panel goal-panel">
          <h2>Tu meta semanal</h2>
          <div
            className="goal-ring"
            style={{
              "--progress":
                Math.min(100, (stats.weekly / state.goal) * 100) + "%",
            }}
          >
            <div>
              <strong>
                {stats.weekly}
                <small>/{state.goal}</small>
              </strong>
              <span>sesiones</span>
            </div>
          </div>
          <p>
            {stats.weekly >= state.goal
              ? "¡Meta alcanzada! Celebra tu constancia."
              : "Cada sesión es tiempo que te regalas."}
          </p>
        </section>
      </div>
      <section className="panel history">
        <h2>Tu historia de movimiento</h2>
        {!state.sessions.length ? (
          <Empty
            title="Tu historia empieza contigo"
            action="Elegir mi primera rutina"
            onAction={onExplore}
          >
            Al completar tu primera sesión, encontrarás aquí tus avances.
          </Empty>
        ) : (
          <ul className="session-list">
            {[...state.sessions].reverse().map((item, index) => (
              <li key={item.date + index}>
                <span className="session-dot" />
                <div>
                  <strong>{item.title}</strong>
                  <span>
                    {item.discipline} ·{" "}
                    {new Date(item.date).toLocaleDateString("es-CL")}
                  </span>
                </div>
                <span>{item.minutes} min</span>
                <span className="badge green">Completado</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
