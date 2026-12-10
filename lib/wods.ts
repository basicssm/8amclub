type WodCopy = {
  /** e.g. "AMRAP 20 min", "For time · Cap 15'" */
  format: string;
  moves: string[];
  note: string;
  /** Optional sticker next to the format, e.g. "No running" */
  tag?: string;
};

/**
 * 8AM Club originals, named after the crew.
 * Loads are Rx men/women. Box 60/50 cm. Wall ball 9/6 kg to 3/2.7 m.
 */
export type Wod = {
  id: string;
  name: string;
  en: WodCopy;
  es: WodCopy;
};

export const WODS: Wod[] = [
  { id: "moni", name: "Moni",
    en: { format: "AMRAP 15 min · One bar 35/25 kg", tag: "Shoulder special",
      moves: ["6 power snatches", "9 strict shoulder press", "12 overhead lunges (alternating)", "20 shoulder taps"],
      note: "One bar, no rest for the delts. Lock out every rep overhead." },
    es: { format: "AMRAP 15 min · Una barra 35/25 kg", tag: "Especial hombros",
      moves: ["6 power snatches", "9 press de hombro estricto", "12 zancadas overhead (alternas)", "20 toques de hombro en plancha"],
      note: "Una barra y cero descanso para los deltoides. Bloquea arriba en cada rep." } },
  { id: "fafi", name: "Fafi",
    en: { format: "4 rounds · For time · Cap 15'",
      moves: ["10 ring rows", "15 wall balls 9/6 kg", "20 sit-ups"],
      note: "Easy to read, hard to finish. Coffee is waiting at the end." },
    es: { format: "4 rondas · Por tiempo · Cap 15'",
      moves: ["10 ring rows", "15 wall balls 9/6 kg", "20 abdominales"],
      note: "Fácil de leer, difícil de acabar. El café espera al final." } },
  { id: "sara", name: "Sara",
    en: { format: "EMOM 16 min · 4 rounds",
      moves: ["Min 1 · 12/10 cal row", "Min 2 · 10 burpees", "Min 3 · 12 kettlebell swings 24/16 kg", "Min 4 · Rest"],
      note: "Every minute on the minute. The rest minute is a gift — enjoy it." },
    es: { format: "EMOM 16 min · 4 rondas",
      moves: ["Min 1 · 12/10 cal remo", "Min 2 · 10 burpees", "Min 3 · 12 kettlebell swings 24/16 kg", "Min 4 · Descanso"],
      note: "Cada minuto, en el minuto. El minuto de descanso es un regalo: disfrútalo." } },
  { id: "albert", name: "Albert",
    en: { format: "5 rounds · For time · Cap 20'",
      moves: ["15/12 cal Echo Bike", "10 thrusters 43/30 kg", "5 ring muscle-ups"],
      note: "Legs on the bike, legs on the bar, then pull yourself over the rings. Nobody finishes alone." },
    es: { format: "5 rondas · Por tiempo · Cap 20'",
      moves: ["15/12 cal Echo Bike", "10 thrusters 43/30 kg", "5 ring muscle-ups"],
      note: "Piernas en la bici, piernas en la barra y luego súbete a las anillas. Aquí nadie acaba solo." } },
  { id: "victor-montero", name: "Víctor Montero",
    en: { format: "Chipper · For time · Cap 20'",
      moves: ["50 double unders", "40 kettlebell swings 24/16 kg", "30 box jumps 60/50 cm", "20 burpees", "10 power cleans 60/40 kg"],
      note: "One long list, one way down. First name and surname: double the work." },
    es: { format: "Chipper · Por tiempo · Cap 20'",
      moves: ["50 dobles de comba", "40 kettlebell swings 24/16 kg", "30 saltos al cajón 60/50 cm", "20 burpees", "10 power cleans 60/40 kg"],
      note: "Una lista larga y solo un camino: hacia abajo. Nombre y apellido, el doble de trabajo." } },
  { id: "cris", name: "Cris",
    en: { format: "AMRAP 15 min",
      moves: ["12/9 cal bike", "10 dumbbell snatches 22.5/15 kg (alternating)", "15 sit-ups"],
      note: "Pedal, pull, crunch. Keep moving and the clock does the rest." },
    es: { format: "AMRAP 15 min",
      moves: ["12/9 cal bici", "10 snatch con mancuerna 22,5/15 kg (alternos)", "15 abdominales"],
      note: "Pedalea, tira, encoge. No pares y el reloj hace el resto." } },
  { id: "muertas", name: "Muertas",
    en: { format: "21-15-9 · For time · Cap 10'",
      moves: ["Deadlifts 100/70 kg", "Bar-facing burpees"],
      note: "Pick it up, put it down, over the bar. Flat back, always." },
    es: { format: "21-15-9 · Por tiempo · Cap 10'",
      moves: ["Peso muerto 100/70 kg", "Burpees frente a la barra"],
      note: "Levanta, suelta y salta la barra. Espalda recta, siempre: que no te maten las muertas." } },
  { id: "oliva", name: "Oliva",
    en: { format: "EMOM 15 min · 5 rounds",
      moves: ["Min 1 · 15 wall balls 9/6 kg", "Min 2 · 12/10 cal row", "Min 3 · 10 toes-to-bar"],
      note: "Smooth like the oil. Steady pace, no drama." },
    es: { format: "EMOM 15 min · 5 rondas",
      moves: ["Min 1 · 15 wall balls 9/6 kg", "Min 2 · 12/10 cal remo", "Min 3 · 10 toes-to-bar"],
      note: "Suave como el aceite. Ritmo constante, sin dramas." } },
  { id: "cidoncha", name: "Cidoncha",
    en: { format: "4 rounds · For time · Cap 20'",
      moves: ["500/400 m row", "15 goblet squats 24/16 kg", "10 hand-release push-ups"],
      note: "Row hard, squat deep, chest to the floor. No shortcuts." },
    es: { format: "4 rondas · Por tiempo · Cap 20'",
      moves: ["500/400 m remo", "15 goblet squats 24/16 kg", "10 flexiones con despegue de manos"],
      note: "Rema fuerte, baja hasta abajo, pecho al suelo. Sin atajos." } },
  { id: "pechito", name: "Pechito",
    en: { format: "Every 3 min × 5 rounds", tag: "Bench special",
      moves: ["8 bench press 60/40 kg", "10 pull-ups", "12/10 cal row", "Rest the remaining time"],
      note: "Chest day, done smart: pull to balance the push. Spotter or safeties on every set." },
    es: { format: "Cada 3 min × 5 rondas", tag: "Especial press banca",
      moves: ["8 press banca 60/40 kg", "10 dominadas", "12/10 cal remo", "Descansa lo que sobre"],
      note: "Día de pecho, pero con cabeza: tira para equilibrar el empuje. Spotter o seguros en cada serie." } },
  { id: "rodri", name: "Rodri",
    en: { format: "AMRAP 16 min", tag: "No running",
      moves: ["12/10 cal row", "10 dumbbell thrusters 2×15/10 kg", "10 box step-ups 60/50 cm"],
      note: "Zero meters of running. Rodri’s orders." },
    es: { format: "AMRAP 16 min", tag: "Sin correr",
      moves: ["12/10 cal remo", "10 thrusters con mancuernas 2×15/10 kg", "10 step-ups al cajón 60/50 cm"],
      note: "Cero metros corriendo. Órdenes de Rodri." } },
  { id: "diavlo", name: "Diavlo",
    en: { format: "6 rounds · For time · Cap 25'", tag: "666",
      moves: ["6 power cleans 60/40 kg", "6 bar-facing burpees", "6 box jumps 60/50 cm", "66 double unders"],
      note: "6 rounds, 6 reps, 66 jumps. Do the math. The devil is spelled with a V." },
    es: { format: "6 rondas · Por tiempo · Cap 25'", tag: "666",
      moves: ["6 power cleans 60/40 kg", "6 burpees frente a la barra", "6 saltos al cajón 60/50 cm", "66 dobles de comba"],
      note: "6 rondas, 6 reps, 66 saltos. Haz la cuenta. El diablo se escribe con V." } },
];
