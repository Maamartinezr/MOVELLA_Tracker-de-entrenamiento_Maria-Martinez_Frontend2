import { useState } from "react";
import {
  Check,
  Sparkles,
  Flame,
  Sun,
  Heart,
  Flower2,
  Infinity as InfinityIcon,
} from "lucide-react";
import { avatars, lifeStages } from "../profile";
import Avatar from "./Avatar";
const icons = {
  sparkles: Sparkles,
  flame: Flame,
  sun: Sun,
  heart: Heart,
  flower: Flower2,
  infinity: InfinityIcon,
};
export default function ProfileForm({ state, onSave }) {
  const [avatar, setAvatar] = useState(state.avatar);
  const [lifeStage, setLifeStage] = useState(state.lifeStage);
  return (
    <form
      className="dialog-content settings-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        onSave({
          name: form.get("name").trim(),
          goal: Number(form.get("goal")),
          theme: form.get("theme"),
          avatar,
          lifeStage,
        });
      }}
    >
      <div className="profile-intro">
        <Avatar id={avatar} />
        <p>
          Un espacio tan único como tú.
          <br />
          <span>Elige cómo quieres verte y sentirte hoy.</span>
        </p>
      </div>
      <fieldset className="avatar-picker">
        <legend>Elige tu avatar</legend>
        <div className="avatar-options">
          {avatars.map((person) => (
            <label className="avatar-option" key={person.id}>
              <input
                type="radio"
                name="avatar"
                value={person.id}
                checked={avatar === person.id}
                onChange={() => setAvatar(person.id)}
                aria-label={person.name}
              />
              <span className="avatar-portrait">
                <Avatar id={person.id} />
                <span className="avatar-check">
                  <Check size={12} />
                </span>
              </span>
              <span className="avatar-name">{person.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="profile-name">¿Quién quieres ser hoy?</label>
      <input
        id="profile-name"
        name="name"
        required
        maxLength="30"
        pattern=".*\S.*"
        defaultValue={state.name}
        autoComplete="nickname"
      />
      <fieldset className="life-stage-picker">
        <legend>¿En qué momento de la vida floreces?</legend>
        <p id="life-stage-help" className="life-stage-help">
          Elige lo que conecte contigo. Puedes cambiarlo cuando quieras o
          dejarlo sin elegir.
        </p>
        <div className="life-stage-options">
          {lifeStages.map((stage) => {
            const Icon = icons[stage.icon];
            return (
              <label className="life-stage-option" key={stage.id}>
                <input
                  type="radio"
                  name="lifeStage"
                  value={stage.id}
                  checked={lifeStage === stage.id}
                  onChange={() => setLifeStage(stage.id)}
                  aria-labelledby={"stage-label-" + stage.id}
                  aria-describedby={"stage-tip-" + stage.id}
                />
                <span className="life-stage-card">
                  <Icon size={19} />
                  <span id={"stage-label-" + stage.id}>{stage.name}</span>
                  <Check className="stage-check" size={15} />
                </span>
                <span
                  className="life-stage-tooltip"
                  role="tooltip"
                  id={"stage-tip-" + stage.id}
                >
                  {stage.description}
                </span>
              </label>
            );
          })}
        </div>
        {lifeStage && (
          <button
            type="button"
            className="text-link clear-life-stage"
            onClick={() => setLifeStage("")}
          >
            Prefiero no elegir por ahora
          </button>
        )}
        <p className="life-stage-note">
          Aquí no hay etiquetas que te limiten. Esta elección es personal y no
          cambia tus rutinas.
        </p>
      </fieldset>
      <label htmlFor="profile-goal">Tu meta de sesiones por semana</label>
      <select id="profile-goal" name="goal" defaultValue={state.goal}>
        {[2, 3, 4, 5].map((value) => (
          <option key={value} value={value}>
            {value} sesiones
          </option>
        ))}
      </select>
      <label htmlFor="profile-theme">Apariencia</label>
      <select id="profile-theme" name="theme" defaultValue={state.theme}>
        <option value="light">Modo claro</option>
        <option value="dark">Modo oscuro</option>
        <option value="system">Según mi dispositivo</option>
      </select>
      <p className="fine-print">
        Tus datos se guardan en este navegador. Perfil local de demostración,
        sin registro ni sincronización entre dispositivos.
      </p>
      <button className="button primary" type="submit">
        Guardar cambios
        <Check size={17} />
      </button>
    </form>
  );
}
