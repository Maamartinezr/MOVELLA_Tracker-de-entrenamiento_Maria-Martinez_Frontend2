import Avatar from "./components/Avatar";
import ProfileForm from "./components/ProfileForm";
import { useEffect, useRef, useState } from "react";
import {
  House,
  Dumbbell,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  Heart,
  Clock3,
  Sparkles,
  Flame,
  Play,
  Trash2,
  Check,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { getWorkouts, getWorkout } from "./api";
import { readState, writeState, statistics, localDate } from "./storage";
import {
  Logo,
  WorkoutCard,
  Dialog,
  Empty,
  PlanForm,
  Notice,
} from "./components/UI";
import { Art } from "./components/Art";
import Player from "./components/Player";
import Progress from "./components/Progress";
const navigation = [
  { id: "home", label: "Inicio", icon: House },
  { id: "train", label: "Entrenar", icon: Dumbbell },
  { id: "plan", label: "Mi plan", icon: CalendarDays },
  { id: "progress", label: "Progreso", icon: ChartNoAxesCombined },
];
export default function App() {
  const [state, setState] = useState(readState);
  const [page, setPage] = useState("home");
  const [collapsed, setCollapsed] = useState(false);
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("Todas");
  const [level, setLevel] = useState("Todos");
  const [duration, setDuration] = useState("Todas");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [detail, setDetail] = useState(null);
  const [detailId, setDetailId] = useState(null);
  const [detailError, setDetailError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [settings, setSettings] = useState(false);
  const [notice, setNotice] = useState("");
  const [storageError, setStorageError] = useState(false);
  const [period, setPeriod] = useState("month");
  const [leave, setLeave] = useState(false);
  const requestId = useRef(0);
  const main = useRef(null);
  const today = new Date();
  const stats = statistics(state.sessions);
  useEffect(() => {
    setStorageError(!writeState(state));
  }, [state]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        state.theme === "system"
          ? media.matches
            ? "dark"
            : "light"
          : state.theme;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [state.theme]);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getWorkouts()
      .then((data) => {
        if (active) setCatalog(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [retry]);
  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(""), 4500);
    return () => clearTimeout(timeout);
  }, [notice]);
  function navigate(next) {
    setPage(next);
    main.current?.focus();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function favorite(id) {
    setState((previous) => ({
      ...previous,
      favorites: previous.favorites.includes(id)
        ? previous.favorites.filter((item) => item !== id)
        : [...previous.favorites, id],
    }));
  }
  async function openDetail(id) {
    const current = ++requestId.current;
    setDetailId(id);
    setDetail(null);
    setDetailError("");
    setPlaying(false);
    setLeave(false);
    try {
      const result = await getWorkout(id);
      if (current === requestId.current) setDetail(result);
    } catch (err) {
      if (current === requestId.current) setDetailError(err.message);
    }
  }
  function closeDetail() {
    if (playing && !leave) {
      setLeave(true);
      return;
    }
    requestId.current++;
    setDetailId(null);
    setPlaying(false);
    setLeave(false);
  }
  function addPlan(id, date) {
    if (date < localDate()) {
      setNotice("Selecciona hoy o una fecha futura.");
      return;
    }
    if (state.plan.some((item) => item.id === id && item.date === date)) {
      setNotice("Esta rutina ya está en tu plan para ese día.");
      return;
    }
    setState((previous) => ({
      ...previous,
      plan: [...previous.plan, { id, date }],
    }));
    setNotice("Rutina agregada a tu plan.");
  }
  function finish(minutes) {
    setState((previous) => ({
      ...previous,
      sessions: [
        ...previous.sessions,
        {
          id: detail.id,
          title: detail.title,
          discipline: detail.discipline,
          minutes,
          date: new Date().toISOString(),
        },
      ],
      plan: previous.plan.filter(
        (item) => !(item.id === detail.id && item.date === localDate()),
      ),
    }));
    setDetailId(null);
    setPlaying(false);
    setNotice("¡Lo hiciste! Tu sesión quedó registrada.");
    navigate("progress");
  }
  const filtered = catalog.filter(
    (item) =>
      (discipline === "Todas" || item.discipline === discipline) &&
      (level === "Todos" || item.level === level) &&
      (duration === "Todas" ||
        (duration === "short" ? item.duration <= 20 : item.duration > 20)) &&
      (!onlyFavorites || state.favorites.includes(item.id)) &&
      (item.title + " " + item.focus + " " + item.category)
        .toLocaleLowerCase("es")
        .includes(search.toLocaleLowerCase("es")),
  );
  function cards(items) {
    return (
      <div className="workout-grid">
        {items.map((workout) => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            favorite={state.favorites.includes(workout.id)}
            onFavorite={favorite}
            onOpen={openDetail}
          />
        ))}
      </div>
    );
  }
  function remoteStatus() {
    return loading ? (
      <div className="loading" role="status">
        <span className="loader" />
        Preparando tu espacio de movimiento…
      </div>
    ) : error ? (
      <div className="error" role="alert">
        <p>{error}</p>
        <button
          className="button secondary"
          onClick={() => setRetry(retry + 1)}
        >
          Reintentar
        </button>
      </div>
    ) : null;
  }
  const sortedPlan = [...state.plan].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  return (
    <div className={"app-shell " + (collapsed ? "collapsed" : "")}>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>
      <aside className="sidebar">
        <div className="sidebar-top">
          <Logo compact={collapsed} />
          <button
            className="collapse-button icon-button"
            aria-label={collapsed ? "Expandir menú" : "Contraer menú"}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>
        <p className="nav-caption">TU ESPACIO DE MOVIMIENTO</p>
        <nav aria-label="Navegación principal">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={"nav-item " + (page === id ? "active" : "")}
              aria-current={page === id ? "page" : undefined}
              title={label}
              onClick={() => navigate(id)}
            >
              <Icon size={21} />
              <span>{label}</span>
              {page === id && <i />}
            </button>
          ))}
        </nav>
        <div className="sidebar-manifesto">
          <Sparkles size={23} />
          <p>
            Tu cuerpo.
            <br />
            Tu movimiento.
            <br />
            <strong>Tus reglas.</strong>
          </p>
          <span>Un momento para volver a ti.</span>
        </div>
        <div className="sidebar-bottom">
          <button
            className="nav-item"
            title="Configuración"
            onClick={() => setSettings(true)}
          >
            <Settings size={20} />
            <span>Configuración</span>
          </button>
          <button
            className="profile"
            onClick={() => setSettings(true)}
            aria-label="Abrir mi perfil"
          >
            <span className="avatar">
              <Avatar id={state.avatar} />
            </span>
            <span>
              <strong>{state.name}</strong>
              <small>Mi perfil</small>
            </span>
            <ChevronRight size={16} />
          </button>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <span className="breadcrumb">
            Mi espacio <ChevronRight size={13} />
            <strong>{navigation.find((item) => item.id === page).label}</strong>
          </span>
          <span className="mobile-brand">
            <Logo />
          </span>
          <div className="topbar-right">
            <span className="date-label">
              {today.toLocaleDateString("es-CL", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </span>
            <span className="topbar-divider" />
            <button
              className="avatar avatar-light"
              aria-label="Mi perfil"
              onClick={() => setSettings(true)}
            >
              <Avatar id={state.avatar} />
            </button>
          </div>
        </header>
        <main id="main" ref={main} tabIndex="-1">
          {storageError && (
            <div className="error" role="alert">
              No se pueden guardar tus cambios en este navegador. Revisa el
              almacenamiento antes de cerrar.
            </div>
          )}
          {page === "home" && (
            <>
              <div className="greeting">
                <div>
                  <p className="eyebrow">ESTE MOMENTO ES PARA TI</p>
                  <h1>
                    Hola, {state.name}
                    <span className="greeting-dot">.</span>
                  </h1>
                  <p>Escucha tu cuerpo. Encuentra tu ritmo. Sigue creciendo.</p>
                </div>
                <span className="home-tag">
                  <Leaf size={15} />
                  Bienestar en movimiento
                </span>
              </div>
              <section className="hero">
                <div className="hero-copy">
                  <span className="hero-kicker">
                    <span />
                    TU FUERZA EMPIEZA EN CASA
                  </span>
                  <h2>
                    Muévete por ti.
                    <br />
                    <span>A tu propio ritmo.</span>
                  </h2>
                  <p>
                    Pilates y calistenia para conectar contigo,
                    <br className="desktop-break" /> descubrir tu fuerza y
                    sentirte bien.
                  </p>
                  <button
                    className="button primary"
                    onClick={() => navigate("train")}
                  >
                    Encuentra tu entrenamiento
                    <ArrowRight size={18} />
                  </button>
                  <div className="hero-foot">
                    <span className="mini-check">
                      <Check size={12} />
                    </span>
                    Sin comparaciones. Sin prisa. Contigo.
                  </div>
                </div>
                <div className="hero-visual">
                  <span className="orbit orbit-one" />
                  <span className="orbit orbit-two" />
                  <Art priority />
                  <span className="visual-tag">
                    <Sparkles size={15} />
                    Tu cuerpo, tus reglas.
                  </span>
                  <span className="hero-number">01 — CONECTA CONTIGO</span>
                </div>
              </section>
              <div className="home-summary">
                <div className="weekly-summary">
                  <span className="summary-icon">
                    <Flame size={22} />
                  </span>
                  <div>
                    <strong>Un pequeño paso, un gran hábito</strong>
                    <p>
                      {stats.weekly} de {state.goal} sesiones esta semana
                    </p>
                  </div>
                  <div className="weekly-dots">
                    {Array.from({ length: state.goal }, (_, i) => (
                      <span key={i} className={i < stats.weekly ? "done" : ""}>
                        {i < stats.weekly ? <Check size={14} /> : i + 1}
                      </span>
                    ))}
                  </div>
                  <button
                    className="text-link"
                    onClick={() => navigate("progress")}
                  >
                    Ver mi progreso
                    <ArrowUpRight size={16} />
                  </button>
                </div>
                <div className="movement-count">
                  <Clock3 size={20} />
                  <strong>
                    {stats.minutes}
                    <span> min</span>
                  </strong>
                  <span>para ti este mes</span>
                </div>
              </div>
              <section>
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">ELIGE CÓMO QUIERES SENTIRTE</p>
                    <h2>Dos caminos. Tu misma fuerza.</h2>
                  </div>
                </div>
                <div className="discipline-grid">
                  <button
                    className="discipline-card pilates-choice"
                    onClick={() => {
                      setDiscipline("Pilates");
                      navigate("train");
                    }}
                  >
                    <span className="discipline-symbol">
                      <Leaf size={28} />
                    </span>
                    <div>
                      <span className="eyebrow">CONECTA Y FLUYE</span>
                      <h3>Pilates</h3>
                      <p>Control, equilibrio y movimiento consciente.</p>
                    </div>
                    <span className="discipline-arrow">
                      <ArrowUpRight />
                    </span>
                  </button>
                  <button
                    className="discipline-card calistenia-choice"
                    onClick={() => {
                      setDiscipline("Calistenia");
                      navigate("train");
                    }}
                  >
                    <span className="discipline-symbol">
                      <Dumbbell size={28} />
                    </span>
                    <div>
                      <span className="eyebrow">DESCUBRE TU FUERZA</span>
                      <h3>Calistenia</h3>
                      <p>Tu propio cuerpo. Un mundo de posibilidades.</p>
                    </div>
                    <span className="discipline-arrow">
                      <ArrowUpRight />
                    </span>
                  </button>
                </div>
              </section>
              <section className="recommended">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">UN BUEN LUGAR PARA EMPEZAR</p>
                    <h2>Un movimiento hacia ti</h2>
                  </div>
                  <button
                    className="text-link"
                    onClick={() => {
                      setDiscipline("Todas");
                      navigate("train");
                    }}
                  >
                    Ver entrenamientos
                    <ArrowRight size={17} />
                  </button>
                </div>
                {remoteStatus()}
                {!loading && !error && cards(catalog.slice(0, 3))}
              </section>
              <div className="manifesto-footer">
                <span>M</span>
                <p>
                  No necesitas seguir el ritmo de nadie más.
                  <br />
                  <strong>Tu fuerza. Tu ritmo. Tu evolución.</strong>
                </p>
                <Sparkles size={22} />
              </div>
            </>
          )}
          {page === "train" && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">TU CUERPO, TUS POSIBILIDADES</p>
                  <h1>Encuentra tu movimiento.</h1>
                  <p>
                    Rutinas de pilates y calistenia para tu espacio y tu ritmo.
                  </p>
                </div>
                <span className="catalog-count">
                  {catalog.length} rutinas · En casa
                </span>
              </div>
              <div className="filters panel">
                <div className="search-field">
                  <Search size={19} />
                  <input
                    type="search"
                    aria-label="Buscar entrenamientos"
                    placeholder="¿Qué te gustaría entrenar hoy?"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div className="filter-row">
                  <div className="filter-tabs" aria-label="Disciplina">
                    {["Todas", "Pilates", "Calistenia"].map((value) => (
                      <button
                        key={value}
                        aria-pressed={discipline === value}
                        className={discipline === value ? "selected" : ""}
                        onClick={() => setDiscipline(value)}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <SlidersHorizontal size={17} />
                  <select
                    aria-label="Nivel"
                    value={level}
                    onChange={(event) => setLevel(event.target.value)}
                  >
                    <option value="Todos">Todos los niveles</option>
                    {["Principiante", "Intermedio", "Avanzado"].map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                  </select>
                  <select
                    aria-label="Duración"
                    value={duration}
                    onChange={(event) => setDuration(event.target.value)}
                  >
                    <option value="Todas">Cualquier duración</option>
                    <option value="short">Hasta 20 min</option>
                    <option value="long">Más de 20 min</option>
                  </select>
                  <button
                    className={
                      "favorites-filter " + (onlyFavorites ? "selected" : "")
                    }
                    aria-pressed={onlyFavorites}
                    onClick={() => setOnlyFavorites(!onlyFavorites)}
                  >
                    <Heart size={16} />
                    Favoritos
                  </button>
                </div>
              </div>
              {remoteStatus()}
              {!loading && !error && (
                <>
                  <p className="result-count" role="status">
                    {filtered.length} entrenamientos para ti
                  </p>
                  {filtered.length ? (
                    cards(filtered)
                  ) : (
                    <Empty
                      title="Probemos con otro movimiento"
                      action="Limpiar filtros"
                      onAction={() => {
                        setSearch("");
                        setDiscipline("Todas");
                        setLevel("Todos");
                        setDuration("Todas");
                        setOnlyFavorites(false);
                      }}
                    >
                      No hay rutinas que coincidan con estos filtros.
                    </Empty>
                  )}
                </>
              )}
            </>
          )}
          {page === "plan" && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">HAZ ESPACIO PARA TI</p>
                  <h1>Tu plan, a tu manera.</h1>
                  <p>
                    Organiza tus rutinas y construye un hábito que se sienta
                    bien.
                  </p>
                </div>
                <button
                  className="button secondary"
                  onClick={() => navigate("train")}
                >
                  <CalendarDays size={17} />
                  Elegir rutina
                </button>
              </div>
              {remoteStatus()}
              {!loading &&
                !error &&
                (!sortedPlan.length ? (
                  <section className="panel">
                    <Empty
                      title="Regálate un momento esta semana"
                      action="Explorar entrenamientos"
                      onAction={() => navigate("train")}
                    >
                      Abre una rutina y elige una fecha para agregarla a tu
                      plan.
                    </Empty>
                  </section>
                ) : (
                  <div className="plan-list">
                    {sortedPlan.map((item) => {
                      const workout = catalog.find(
                        (entry) => entry.id === item.id,
                      );
                      return (
                        workout && (
                          <article
                            className="plan-item panel"
                            key={item.id + item.date}
                          >
                            <div className="plan-date">
                              <strong>
                                {new Date(item.date + "T12:00:00").getDate()}
                              </strong>
                              <span>
                                {new Date(
                                  item.date + "T12:00:00",
                                ).toLocaleDateString("es-CL", {
                                  month: "short",
                                })}
                              </span>
                            </div>
                            <div className="plan-info">
                              <span
                                className={
                                  "badge " +
                                  (workout.discipline === "Pilates"
                                    ? "violet"
                                    : "yellow")
                                }
                              >
                                {workout.discipline}
                              </span>
                              <h2>{workout.title}</h2>
                              <p>
                                {workout.duration} min · {workout.level}{" "}
                                {item.date < localDate()
                                  ? "· Pendiente de reprogramar"
                                  : "· Pendiente"}
                              </p>
                            </div>
                            <button
                              className="button secondary"
                              onClick={() => openDetail(item.id)}
                            >
                              Ver entrenamiento
                              <ArrowRight size={16} />
                            </button>
                            <button
                              className="icon-button"
                              aria-label={"Quitar del plan: " + workout.title}
                              onClick={() => {
                                setState((previous) => ({
                                  ...previous,
                                  plan: previous.plan.filter(
                                    (entry) =>
                                      !(
                                        entry.id === item.id &&
                                        entry.date === item.date
                                      ),
                                  ),
                                }));
                                setNotice("Rutina eliminada del plan.");
                              }}
                            >
                              <Trash2 size={18} />
                            </button>
                          </article>
                        )
                      );
                    })}
                  </div>
                ))}
            </>
          )}
          {page === "progress" && (
            <Progress
              state={state}
              period={period}
              onPeriod={setPeriod}
              onExplore={() => navigate("train")}
            />
          )}
          <footer className="page-footer">
            <span>
              MOVELLA <i>·</i> Muévete por ti.
            </span>
            <span>Hecho para acompañar tu evolución.</span>
          </footer>
        </main>
      </div>
      <nav className="mobile-nav" aria-label="Navegación móvil">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            aria-current={page === id ? "page" : undefined}
            className={page === id ? "active" : ""}
            onClick={() => navigate(id)}
          >
            <Icon size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {notice && (
        <div className="toast" role="status">
          <Notice>{notice}</Notice>
        </div>
      )}
      {detailId && (
        <Dialog
          title={playing ? "Entrenamiento en curso" : "Tu entrenamiento"}
          onClose={closeDetail}
          wide
        >
          {playing && detail && (
            <div hidden={leave}>
              <Player workout={detail} onFinish={finish} suspended={leave} />
            </div>
          )}
          {leave ? (
            <div className="dialog-content">
              <h3>¿Salir de esta sesión?</h3>
              <p>La sesión incompleta no se registrará.</p>
              <div className="dialog-actions">
                <button
                  className="button secondary"
                  onClick={() => setLeave(false)}
                >
                  Seguir entrenando
                </button>
                <button className="button outline" onClick={closeDetail}>
                  Salir sin guardar
                </button>
              </div>
            </div>
          ) : playing ? null : detailError ? (
            <div className="error" role="alert">
              <p>{detailError}</p>
              <button
                className="button secondary"
                onClick={() => openDetail(detailId)}
              >
                Reintentar detalle
              </button>
            </div>
          ) : !detail ? (
            <p className="loading" role="status">
              Cargando tu rutina…
            </p>
          ) : (
            <>
              <div className={"detail-art " + detail.color}>
                <Art pose={detail.art} />
                <span className="detail-art-caption">
                  Ilustración decorativa · sigue las indicaciones de cada paso
                </span>
              </div>
              <div className="dialog-content">
                <div className="card-badges">
                  <span
                    className={
                      "badge " +
                      (detail.discipline === "Pilates" ? "violet" : "yellow")
                    }
                  >
                    {detail.discipline}
                  </span>
                  <span className="level">{detail.level}</span>
                  {detail.extra && (
                    <span className="badge extra-badge">Extra · +20 min</span>
                  )}
                </div>
                <h3 className="detail-title">{detail.title}</h3>
                <p>{detail.description}</p>
                <div className="detail-metrics">
                  <span>
                    <Clock3 size={17} />
                    {detail.duration} min estimados
                  </span>
                  <span>
                    <Flame size={17} />
                    {detail.calories} kcal aprox.
                  </span>
                </div>
                <p className="equipment">
                  <strong>Necesitas:</strong> {detail.equipment}
                </p>
                <h4>Tu secuencia de hoy</h4>
                <ol className="exercise-list">
                  {detail.exercises.map((step, index) => (
                    <li key={step.name}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{step.name}</strong>
                        <p>{step.reps}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="fine-print">
                  Guía textual con temporizador por ejercicio. La duración
                  incluye un ritmo libre y descansos. Las calorías son
                  estimaciones ilustrativas. Adapta el movimiento a tus
                  posibilidades.
                </p>
                <button
                  className="button primary full-width"
                  onClick={() => setPlaying(true)}
                >
                  <Play size={18} />
                  Comenzar entrenamiento
                </button>
                <PlanForm workout={detail} onSave={addPlan} />
              </div>
            </>
          )}
        </Dialog>
      )}
      {settings && (
        <Dialog title="Tu espacio personal" onClose={() => setSettings(false)}>
          <ProfileForm
            state={state}
            onSave={(updates) => {
              setState((previous) => ({ ...previous, ...updates }));
              setSettings(false);
              setNotice("Tu perfil se actualizó.");
            }}
          />
        </Dialog>
      )}
    </div>
  );
}
