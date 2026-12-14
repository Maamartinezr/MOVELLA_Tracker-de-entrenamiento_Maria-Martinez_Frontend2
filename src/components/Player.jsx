import { useEffect, useState } from "react";
import { Play, Pause, ArrowRight, Check, RotateCcw } from "lucide-react";
export default function Player({ workout, onFinish, suspended = false }) {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(workout.exercises[0].seconds);
  const [elapsed, setElapsed] = useState(0);
  const step = workout.exercises[index];
  useEffect(() => {
    if (!running || suspended) return;
    const timer = setInterval(() => {
      setSeconds((value) => Math.max(0, value - 1));
      setElapsed((value) => value + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [running, suspended]);
  useEffect(() => {
    if (seconds === 0) setRunning(false);
  }, [seconds]);
  function next() {
    if (index === workout.exercises.length - 1) {
      onFinish(Math.max(1, Math.ceil(elapsed / 60)));
      return;
    }
    setIndex(index + 1);
    setSeconds(workout.exercises[index + 1].seconds);
    setRunning(false);
  }
  return (
    <div className="player">
      <div className="player-top">
        <span className="eyebrow">TU MOMENTO MOVELLA</span>
        <span>
          {index + 1} / {workout.exercises.length}
        </span>
      </div>
      <progress
        aria-label="Progreso de la sesión"
        value={index + 1}
        max={workout.exercises.length}
      />
      <p className="player-label">Guía por pasos · ritmo libre</p>
      <h3>{step.name}</h3>
      <p className="reps">{step.reps}</p>
      <div className="timer" role="timer" aria-label="Tiempo restante">
        {String(Math.floor(seconds / 60)).padStart(2, "0")}
        <span>:</span>
        {String(seconds % 60).padStart(2, "0")}
      </div>
      <p className="cue">{step.cue}</p>
      <div className="player-controls">
        <button
          className="button primary"
          onClick={() => setRunning(!running)}
          disabled={seconds === 0}
        >
          {running ? <Pause size={18} /> : <Play size={18} />}{" "}
          {running ? "Pausar" : "Iniciar temporizador"}
        </button>
        <button
          className="icon-button"
          aria-label="Reiniciar paso"
          onClick={() => {
            setSeconds(step.seconds);
            setRunning(false);
          }}
        >
          <RotateCcw size={19} />
        </button>
      </div>
      <button className="button player-next" onClick={next}>
        {index === workout.exercises.length - 1 ? (
          <>
            <Check size={18} />
            Finalizar entrenamiento
          </>
        ) : (
          <>
            Siguiente ejercicio
            <ArrowRight size={18} />
          </>
        )}
      </button>
      <p className="fine-print">
        Puedes avanzar a tu ritmo. Se registrará el tiempo activo del
        temporizador (mínimo 1 minuto). Detente si sientes dolor.
      </p>
    </div>
  );
}
