type WodCopy = {
  /** e.g. "AMRAP 20 min", "For time" */
  format: string;
  moves: string[];
  note: string;
  /** Optional sticker on the card, e.g. "No running" */
  tag?: string;
};

/** 8AM Club originals, named after the crew. */
export type Wod = {
  id: string;
  name: string;
  en: WodCopy;
  es: WodCopy;
};

export const WODS: Wod[] = [
  { id: "moni", name: "Moni",
    en: { format: "AMRAP 12 min",
      moves: ["10 kettlebell swings 24/16 kg", "10 box jumps", "200 m run"],
      note: "Swing it, jump it, run it. Smile while you do it." },
    es: { format: "AMRAP 12 min",
      moves: ["10 kettlebell swings 24/16 kg", "10 saltos al cajón", "200 m carrera"],
      note: "Balancea, salta, corre. Y con una sonrisa." } },
  { id: "fafi", name: "Fafi",
    en: { format: "3 rounds · For time",
      moves: ["400 m run", "15 wall balls 9/6 kg", "20 sit-ups"],
      note: "Easy to read, hard to finish. Coffee is waiting at the end." },
    es: { format: "3 rondas · Por tiempo",
      moves: ["400 m carrera", "15 wall balls 9/6 kg", "20 abdominales"],
      note: "Fácil de leer, difícil de acabar. El café espera al final." } },
  { id: "sara", name: "Sara",
    en: { format: "EMOM 16 min",
      moves: ["Min 1 · 12 cal row", "Min 2 · 10 burpees", "Min 3 · 15 air squats", "Min 4 · Rest"],
      note: "Every minute on the minute. The rest minute is a gift — enjoy it." },
    es: { format: "EMOM 16 min",
      moves: ["Min 1 · 12 cal remo", "Min 2 · 10 burpees", "Min 3 · 15 sentadillas", "Min 4 · Descanso"],
      note: "Cada minuto, en el minuto. El minuto de descanso es un regalo: disfrútalo." } },
  { id: "albert", name: "Albert",
    en: { format: "5 rounds · For time",
      moves: ["10 deadlifts 70/50 kg", "10 push-ups", "20 walking lunges"],
      note: "Heavy, honest and steady. Nobody finishes alone." },
    es: { format: "5 rondas · Por tiempo",
      moves: ["10 peso muerto 70/50 kg", "10 flexiones", "20 zancadas"],
      note: "Pesado, honesto y constante. Aquí nadie acaba solo." } },
  { id: "victor-montero", name: "Víctor Montero",
    en: { format: "Chipper · For time",
      moves: ["50 double unders", "40 kettlebell swings 24/16 kg", "30 box jumps", "20 burpees", "10 power cleans 60/40 kg"],
      note: "One long list, one way down. Two names, double the work." },
    es: { format: "Chipper · Por tiempo",
      moves: ["50 dobles de comba", "40 kettlebell swings 24/16 kg", "30 saltos al cajón", "20 burpees", "10 power cleans 60/40 kg"],
      note: "Una lista larga y solo un camino: hacia abajo. Dos apellidos, el doble de trabajo." } },
  { id: "cris", name: "Cris",
    en: { format: "AMRAP 15 min",
      moves: ["12 cal bike", "10 dumbbell snatches 22.5/15 kg", "10 sit-ups"],
      note: "Pedal, pull, crunch. Keep moving and the clock does the rest." },
    es: { format: "AMRAP 15 min",
      moves: ["12 cal bici", "10 snatch con mancuerna 22,5/15 kg", "10 abdominales"],
      note: "Pedalea, tira, encoge. No pares y el reloj hace el resto." } },
  { id: "muertas", name: "Muertas",
    en: { format: "21-15-9 · For time",
      moves: ["Deadlifts 80/55 kg", "Burpees"],
      note: "Pick it up, put it down, hit the floor. Repeat until dead(lifted)." },
    es: { format: "21-15-9 · Por tiempo",
      moves: ["Peso muerto 80/55 kg", "Burpees"],
      note: "Levanta, suelta, al suelo. Hasta que las muertas te maten." } },
  { id: "oliva", name: "Oliva",
    en: { format: "EMOM 15 min",
      moves: ["Min 1 · 15 wall balls 9/6 kg", "Min 2 · 12 cal row", "Min 3 · 10 push-ups"],
      note: "Smooth like the oil. Steady pace, no drama." },
    es: { format: "EMOM 15 min",
      moves: ["Min 1 · 15 wall balls 9/6 kg", "Min 2 · 12 cal remo", "Min 3 · 10 flexiones"],
      note: "Suave como el aceite. Ritmo constante, sin dramas." } },
  { id: "cidoncha", name: "Cidoncha",
    en: { format: "4 rounds · For time",
      moves: ["500 m row", "15 goblet squats 24/16 kg", "10 hand-release push-ups"],
      note: "Row hard, squat deep, chest to the floor. No shortcuts." },
    es: { format: "4 rondas · Por tiempo",
      moves: ["500 m remo", "15 goblet squats 24/16 kg", "10 flexiones con despegue de manos"],
      note: "Rema fuerte, baja hasta abajo, pecho al suelo. Sin atajos." } },
  { id: "pechito", name: "Pechito",
    en: { format: "5 rounds · For time", tag: "Bench special",
      moves: ["10 bench press 60/40 kg", "15 push-ups", "20 sit-ups"],
      note: "Every day is chest day. Spotter mandatory, pump guaranteed." },
    es: { format: "5 rondas · Por tiempo", tag: "Especial press banca",
      moves: ["10 press banca 60/40 kg", "15 flexiones", "20 abdominales"],
      note: "Todos los días son día de pecho. Spotter obligatorio, pump garantizado." } },
  { id: "rodri", name: "Rodri",
    en: { format: "AMRAP 16 min", tag: "No running",
      moves: ["10 cal row", "10 dumbbell thrusters 15/10 kg", "10 box step-ups"],
      note: "Zero meters of running. Rodri’s orders." },
    es: { format: "AMRAP 16 min", tag: "Sin correr",
      moves: ["10 cal remo", "10 thrusters con mancuerna 15/10 kg", "10 step-ups al cajón"],
      note: "Cero metros corriendo. Órdenes de Rodri." } },
];
