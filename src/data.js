const cardBackgrounds = {
  "pilates-flow": "sage",
  "fuerza-base": "sky",
  "pilates-core": "blush",
  "energia-total": "mint",
  "movilidad-suave": "sky",
  "fuerza-progresiva": "sage",
  "calistenia-suave": "blush",
  "estabilidad-control": "sky",
  "fuerza-sin-limites": "mint",
  "dominio-corporal": "rose",
  "fuerza-sin-prisa": "sage",
  "base-completa": "gold",
  "equilibrio-suelo": "mint",
  "pilates-puente": "blush",
  "pilates-lateral": "sky",
  "pilates-control-total": "sage",
  "pilates-centro-activo": "lavender",
  "pilates-fluidez-avanzada": "mint",
  "pilates-conexion-larga": "blush",
  "pilates-base-completa": "sage",
  "pilates-fuerza-profunda": "sky",
};
const exercise = (name, reps, seconds, cue) => ({ name, reps, seconds, cue });
const initialWorkouts = [
  {
    id: "pilates-flow",
    title: "Pilates para conectar",
    discipline: "Pilates",
    category: "Movilidad",
    duration: 15,
    level: "Principiante",
    focus: "Control y equilibrio",
    color: "lavender",
    art: "stretch",
    description:
      "Un momento para ti. Conecta la respiración con movimientos suaves y conscientes.",
    calories: 65,
    equipment: "Colchoneta",
    exercises: [
      exercise(
        "Respiración consciente",
        "5 respiraciones",
        60,
        "Inhala por la nariz y exhala despacio. Mantén los hombros relajados.",
      ),
      exercise(
        "Puente de glúteos",
        "10 repeticiones",
        90,
        "Con los pies apoyados, eleva la pelvis sin arquear la espalda.",
      ),
      exercise(
        "Elevación lateral de pierna",
        "8 por lado",
        90,
        "De lado, mantén la pelvis estable y mueve la pierna con control.",
      ),
      exercise(
        "Estiramiento final",
        "30 segundos por lado",
        60,
        "Busca una tensión suave y respira sin forzar el movimiento.",
      ),
    ],
  },
  {
    id: "fuerza-base",
    title: "Tu primera rutina de fuerza",
    discipline: "Calistenia",
    category: "Fuerza",
    duration: 20,
    level: "Principiante",
    focus: "Fuerza con tu propio peso",
    color: "gold",
    art: "squat",
    description:
      "Construye tu base, a tu ritmo. Movimientos sencillos para descubrir tu fuerza en casa.",
    calories: 110,
    equipment: "Colchoneta y silla estable",
    exercises: [
      exercise(
        "Marcha en el sitio",
        "60 segundos",
        60,
        "Marcha suavemente para preparar el cuerpo.",
      ),
      exercise(
        "Sentadilla a una silla",
        "10 repeticiones",
        90,
        "Usa una silla estable, lleva la cadera atrás y sube con control.",
      ),
      exercise(
        "Flexión en pared",
        "8 repeticiones",
        90,
        "Apoya las manos en una pared firme y flexiona los codos suavemente.",
      ),
      exercise(
        "Movilidad de hombros",
        "8 círculos",
        60,
        "Realiza círculos lentos sin provocar dolor.",
      ),
    ],
  },
  {
    id: "pilates-core",
    title: "Un centro más fuerte",
    discipline: "Pilates",
    category: "Fuerza",
    duration: 25,
    level: "Intermedio",
    focus: "Core y estabilidad",
    color: "rose",
    art: "stretch",
    description:
      "Trabaja tu estabilidad con una secuencia de pilates enfocada en el centro del cuerpo.",
    calories: 120,
    equipment: "Colchoneta",
    exercises: [
      exercise(
        "Preparación abdominal",
        "10 repeticiones",
        90,
        "Exhala al elevar ligeramente cabeza y hombros sin tirar del cuello.",
      ),
      exercise(
        "Dead bug alternado",
        "8 por lado",
        90,
        "Mueve brazo y pierna opuestos sin perder la posición de la espalda.",
      ),
      exercise(
        "Puente con pausa",
        "10 repeticiones",
        90,
        "Eleva la pelvis y mantén dos segundos con una respiración fluida.",
      ),
      exercise(
        "Descanso y respiración",
        "60 segundos",
        60,
        "Apoya la espalda, suelta los hombros y respira con calma.",
      ),
    ],
  },
  {
    id: "energia-total",
    title: "Energía de cuerpo completo",
    discipline: "Calistenia",
    category: "Cardio",
    duration: 30,
    level: "Intermedio",
    focus: "Resistencia y energía",
    color: "plum",
    art: "squat",
    description:
      "Activa todo tu cuerpo con una rutina sin saltos que combina fuerza y resistencia.",
    calories: 180,
    equipment: "Colchoneta",
    exercises: [
      exercise(
        "Paso lateral activo",
        "60 segundos",
        60,
        "Da pasos laterales amplios y acompaña con los brazos.",
      ),
      exercise(
        "Sentadilla controlada",
        "12 repeticiones",
        90,
        "Mantén las rodillas alineadas con los pies y una amplitud cómoda.",
      ),
      exercise(
        "Plancha de rodillas",
        "20 segundos",
        60,
        "Apoya rodillas y antebrazos, manteniendo el tronco estable.",
      ),
      exercise(
        "Vuelta a la calma",
        "60 segundos",
        60,
        "Reduce el ritmo y recupera una respiración tranquila.",
      ),
    ],
  },
  {
    id: "movilidad-suave",
    title: "Pausa, respira y fluye",
    discipline: "Pilates",
    category: "Movilidad",
    duration: 10,
    level: "Principiante",
    focus: "Movilidad y bienestar",
    color: "sage",
    art: "stretch",
    description:
      "Una pausa amable para liberar tensión después de un día largo.",
    calories: 35,
    equipment: "Colchoneta",
    exercises: [
      exercise(
        "Respiración sentada",
        "5 respiraciones",
        60,
        "Alarga la espalda sin rigidez y relaja la mandíbula.",
      ),
      exercise(
        "Gato y vaca",
        "8 repeticiones",
        90,
        "En cuatro apoyos, moviliza la columna con suavidad.",
      ),
      exercise(
        "Rotación torácica",
        "6 por lado",
        90,
        "Abre el brazo y sigue la mano con la mirada sin forzar.",
      ),
      exercise(
        "Estiramiento suave",
        "60 segundos",
        60,
        "Estira dentro de un rango cómodo y respira libremente.",
      ),
    ],
  },
  {
    id: "fuerza-progresiva",
    title: "Un paso más de fuerza",
    discipline: "Calistenia",
    category: "Fuerza",
    duration: 35,
    level: "Avanzado",
    focus: "Fuerza y progresión",
    color: "lavender",
    art: "squat",
    description:
      "Un nuevo desafío para quienes ya tienen experiencia y una técnica sólida.",
    calories: 210,
    equipment: "Colchoneta",
    exercises: [
      exercise(
        "Movilidad dinámica",
        "60 segundos",
        60,
        "Prepara muñecas, hombros y caderas con movimientos progresivos.",
      ),
      exercise(
        "Zancada alterna",
        "10 por lado",
        90,
        "Da un paso cómodo y mantén el tronco erguido.",
      ),
      exercise(
        "Flexiones",
        "8 repeticiones",
        90,
        "Mantén el cuerpo alineado; apoya rodillas si lo necesitas.",
      ),
      exercise(
        "Vuelta a la calma",
        "60 segundos",
        60,
        "Recupera el ritmo respiratorio con movimientos suaves.",
      ),
    ],
  },
];

const movementTemplates = {
  mermaid: [
    exercise(
      "Respiración y preparación",
      "5 respiraciones profundas",
      60,
      "Respira con calma y prepara una posición cómoda sobre la colchoneta.",
    ),
    exercise(
      "Inclinación lateral de rodillas",
      "8 por lado",
      90,
      "Desde una posición de rodillas cómoda, inclina el tronco y lleva un brazo sobre la cabeza sin forzar.",
    ),
    exercise(
      "Estiramiento de sirena",
      "30 segundos por lado",
      90,
      "Siéntate con las piernas flexionadas a un lado. Apoya una mano y alarga el otro brazo con suavidad.",
    ),
    exercise(
      "Rotación torácica",
      "6 por lado",
      90,
      "Abre el brazo y acompaña con la mirada dentro de un rango cómodo.",
    ),
    exercise(
      "Movilidad de columna",
      "8 repeticiones lentas",
      90,
      "Mueve la columna de forma progresiva, coordinando la respiración.",
    ),
    exercise(
      "Vuelta a la calma",
      "60 segundos",
      60,
      "Apoya el cuerpo con comodidad y recupera una respiración tranquila.",
    ),
  ],
  bird: [
    exercise(
      "Gato y vaca",
      "8 repeticiones",
      60,
      "En cuatro apoyos, moviliza la columna suavemente.",
    ),
    exercise(
      "Bird dog alternado",
      "8 por lado",
      90,
      "En cuatro apoyos, extiende brazo y pierna contrarios sin girar la pelvis.",
    ),
    exercise(
      "Patada posterior de rodillas",
      "10 por lado",
      90,
      "Desde cuatro apoyos, eleva una pierna hacia atrás manteniendo el tronco estable.",
    ),
    exercise(
      "Elevación lateral de pierna",
      "10 por lado",
      90,
      "De lado, alarga y eleva la pierna sin mover la pelvis.",
    ),
    exercise(
      "Plancha lateral de rodillas",
      "20 segundos por lado",
      90,
      "Apoya antebrazo y rodillas y alarga el tronco manteniendo un apoyo estable.",
    ),
    exercise(
      "Descanso y respiración",
      "60 segundos",
      60,
      "Suelta la tensión y respira libremente.",
    ),
  ],
  bridge: [
    exercise(
      "Respiración tumbada",
      "5 respiraciones",
      60,
      "Apoya espalda y pies y relaja los hombros.",
    ),
    exercise(
      "Puente de glúteos",
      "12 repeticiones",
      90,
      "Con los pies apoyados, eleva y baja la pelvis con control.",
    ),
    exercise(
      "Puente con marcha",
      "8 por lado",
      90,
      "Desde un puente cómodo, alterna una pequeña elevación de cada pie manteniendo la pelvis estable.",
    ),
    exercise(
      "Elevación de pierna de lado",
      "10 por lado",
      90,
      "Mantén el tronco estable y una amplitud cómoda.",
    ),
    exercise(
      "Abdominal en V adaptado",
      "6 repeticiones",
      90,
      "Sentada, inclina ligeramente el tronco y eleva una pierna cada vez. Apoya las manos si lo necesitas.",
    ),
    exercise(
      "Estiramiento final",
      "60 segundos",
      60,
      "Recupera una posición cómoda y respira sin forzar.",
    ),
  ],
  fold: [
    exercise(
      "Marcha y movilidad",
      "60 segundos",
      60,
      "Marcha suavemente y moviliza hombros y caderas.",
    ),
    exercise(
      "Bisagra de cadera",
      "10 repeticiones",
      90,
      "Lleva la cadera atrás con rodillas cómodas y la espalda alargada.",
    ),
    exercise(
      "Inclinación con giro suave",
      "6 por lado",
      90,
      "Con pies separados, inclina el tronco y apoya una mano en la espinilla; abre el otro brazo sin forzar.",
    ),
    exercise(
      "Sentadilla a una silla",
      "10 repeticiones",
      90,
      "Utiliza una silla firme y sube con control.",
    ),
    exercise(
      "Flexión en pared",
      "8 repeticiones",
      90,
      "Apoya las manos en una pared firme y flexiona los codos de forma controlada.",
    ),
    exercise(
      "Movilidad final",
      "60 segundos",
      60,
      "Reduce el ritmo con movimientos suaves.",
    ),
  ],
  lunge: [
    exercise(
      "Paso lateral y movilidad",
      "60 segundos",
      60,
      "Activa el cuerpo con pasos laterales y círculos de hombros.",
    ),
    exercise(
      "Zancada alterna",
      "10 por lado",
      90,
      "Da un paso cómodo, flexiona las rodillas y mantén el tronco erguido.",
    ),
    exercise(
      "Zancada con brazos elevados",
      "8 por lado",
      90,
      "Mantén un apoyo estable y eleva los brazos en un rango cómodo.",
    ),
    exercise(
      "Sentadilla controlada",
      "12 repeticiones",
      90,
      "Lleva la cadera atrás y mantén las rodillas alineadas con los pies.",
    ),
    exercise(
      "Plancha de rodillas",
      "25 segundos",
      90,
      "Apoya antebrazos y rodillas y mantén el abdomen activo sin contener la respiración.",
    ),
    exercise(
      "Vuelta a la calma",
      "60 segundos",
      60,
      "Camina despacio y recupera la respiración.",
    ),
  ],
  pushup: [
    exercise(
      "Movilidad de muñecas y hombros",
      "60 segundos",
      60,
      "Prepara las articulaciones con movimientos progresivos.",
    ),
    exercise(
      "Flexiones controladas",
      "3 series de 8",
      120,
      "Mantén el cuerpo alineado al flexionar los codos. Apoya las rodillas para reducir la dificultad.",
    ),
    exercise(
      "Zancada alterna",
      "3 series de 10 por lado",
      120,
      "Elige una amplitud que permita conservar el equilibrio.",
    ),
    exercise(
      "Plancha con toque de hombro",
      "3 series de 8 por lado",
      120,
      "Desde un apoyo estable, toca un hombro sin girar el tronco; separa los pies para facilitar el control.",
    ),
    exercise(
      "Sentadilla con pausa",
      "3 series de 12",
      120,
      "Haz una pausa breve dentro de una amplitud cómoda y sube con control.",
    ),
    exercise(
      "Movilidad y respiración",
      "60 segundos",
      60,
      "Suelta la tensión de hombros y recupera el ritmo respiratorio.",
    ),
  ],
};
const artwork = {
  mermaid: "pilates-mermaid",
  bird: "pilates-bird-dog",
  bridge: "pilates-bridge",
  fold: "calisthenics-fold",
  lunge: "calisthenics-lunge",
  pushup: "calisthenics-pushup",
};

const sequenceOrder = {
  "calistenia-suave": [0, 1, 4, 2, 5],
  "estabilidad-control": [0, 1, 4, 3, 5],
  "fuerza-sin-limites": [0, 1, 4, 3, 5],
  "dominio-corporal": [0, 2, 3, 4, 1, 5],
  "equilibrio-suelo": [0, 1, 3, 2, 5],
  "pilates-puente": [0, 1, 2, 4, 5],
  "pilates-lateral": [0, 1, 3, 2, 5],
};
function planExercises(id, movement, level, extra) {
  const template = movementTemplates[movement];
  const order = sequenceOrder[id] || [0, 1, 2, 3, 4, 5];
  const selected = order.map((index) => template[index]);
  const rounds = level === "Avanzado" ? (extra ? 3 : 2) : extra ? 2 : 1;
  const blocks = Array.from({ length: rounds }, (_, round) =>
    selected.slice(1, -1).map((step) => ({
      ...step,
      name:
        rounds > 1 ? "Bloque " + (round + 1) + " · " + step.name : step.name,
      cue:
        step.cue +
        (rounds > 1 ? " Descansa entre bloques lo que necesites." : ""),
    })),
  ).flat();
  return [{ ...selected[0] }, ...blocks, { ...selected[selected.length - 1] }];
}

function routine(
  id,
  title,
  discipline,
  level,
  duration,
  movement,
  focus,
  extra = false,
) {
  return {
    id,
    title,
    discipline,
    level,
    duration,
    extra,
    category: ["mermaid", "fold"].includes(movement) ? "Movilidad" : "Fuerza",
    focus,
    color: cardBackgrounds[id],
    art: artwork[movement],
    description: extra
      ? "Una sesión más larga para dedicarte tiempo, practicar con calma y descansar entre series. Avanza a tu propio ritmo."
      : "Una secuencia en casa centrada en " +
        focus.toLocaleLowerCase("es") +
        ". Adapta la amplitud y las pausas a tus posibilidades.",
    calories: Math.round(duration * (discipline === "Pilates" ? 4 : 6)),
    equipment:
      movement === "fold" ? "Colchoneta y silla estable" : "Colchoneta",
    exercises: planExercises(id, movement, level, extra),
  };
}
const existingMovement = {
  "pilates-flow": "mermaid",
  "fuerza-base": "fold",
  "pilates-core": "bird",
  "energia-total": "lunge",
  "movilidad-suave": "mermaid",
  "fuerza-progresiva": "pushup",
};
export const workouts = [
  ...initialWorkouts.map((workout) => ({
    ...workout,
    color: cardBackgrounds[workout.id],
    art: artwork[existingMovement[workout.id]],
    extra: workout.id === "fuerza-progresiva",
    exercises:
      workout.id === "pilates-flow"
        ? [...workout.exercises.slice(0, 3), movementTemplates.mermaid[2]]
        : movementTemplates[existingMovement[workout.id]].map((step) => ({
            ...step,
          })),
  })),
  routine(
    "calistenia-suave",
    "Calistenia suave en casa",
    "Calistenia",
    "Principiante",
    18,
    "lunge",
    "Movilidad y fuerza de base",
  ),
  routine(
    "estabilidad-control",
    "Estabilidad y control",
    "Calistenia",
    "Intermedio",
    20,
    "lunge",
    "Equilibrio y coordinación",
  ),
  routine(
    "fuerza-sin-limites",
    "Fuerza sin límites",
    "Calistenia",
    "Avanzado",
    20,
    "pushup",
    "Control y fuerza corporal",
  ),
  routine(
    "dominio-corporal",
    "Dominio de cuerpo completo",
    "Calistenia",
    "Avanzado",
    20,
    "lunge",
    "Resistencia y estabilidad",
  ),
  routine(
    "fuerza-sin-prisa",
    "Fuerza para empezar sin prisa",
    "Calistenia",
    "Principiante",
    22,
    "fold",
    "Bases del movimiento",
    true,
  ),
  routine(
    "base-completa",
    "Tu base de fuerza completa",
    "Calistenia",
    "Principiante",
    25,
    "lunge",
    "Fuerza y movilidad",
    true,
  ),
  routine(
    "equilibrio-suelo",
    "Equilibrio desde el suelo",
    "Pilates",
    "Principiante",
    18,
    "bird",
    "Coordinación y estabilidad",
  ),
  routine(
    "pilates-puente",
    "Puentes que te fortalecen",
    "Pilates",
    "Intermedio",
    20,
    "bridge",
    "Glúteos y cadena posterior",
  ),
  routine(
    "pilates-lateral",
    "Fluidez y fuerza lateral",
    "Pilates",
    "Intermedio",
    20,
    "mermaid",
    "Control lateral y movilidad",
  ),
  routine(
    "pilates-control-total",
    "Control de pies a cabeza",
    "Pilates",
    "Avanzado",
    20,
    "bird",
    "Estabilidad y coordinación",
  ),
  routine(
    "pilates-centro-activo",
    "Tu centro en movimiento",
    "Pilates",
    "Avanzado",
    20,
    "bridge",
    "Core y fuerza",
  ),
  routine(
    "pilates-fluidez-avanzada",
    "Fluidez que desafía",
    "Pilates",
    "Avanzado",
    20,
    "mermaid",
    "Equilibrio y movilidad",
  ),
  routine(
    "pilates-conexion-larga",
    "Conecta contigo sin prisa",
    "Pilates",
    "Principiante",
    22,
    "mermaid",
    "Respiración y movilidad",
    true,
  ),
  routine(
    "pilates-base-completa",
    "Pilates de base completo",
    "Pilates",
    "Principiante",
    25,
    "bridge",
    "Control y fuerza de base",
    true,
  ),
  routine(
    "pilates-fuerza-profunda",
    "Fuerza profunda y equilibrio",
    "Pilates",
    "Avanzado",
    35,
    "bird",
    "Control y resistencia",
    true,
  ),
];

export const summaries = workouts.map(
  ({
    exercises: _exercises,
    description: _description,
    calories: _calories,
    equipment: _equipment,
    ...summary
  }) => summary,
);
