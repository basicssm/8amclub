type WodCopy = {
  /** e.g. "AMRAP 20 min", "For time" */
  format: string;
  moves: string[];
  note: string;
};

export type Wod = {
  id: string;
  name: string;
  /** "classic" = CrossFit benchmark, "club" = an 8AM Club original */
  kind: "classic" | "club";
  en: WodCopy;
  es: WodCopy;
};

export const WODS: Wod[] = [
  { id: "cindy", name: "Cindy", kind: "classic",
    en: { format: "AMRAP 20 min",
      moves: ["5 pull-ups", "10 push-ups", "15 air squats"],
      note: "As many rounds as possible. Count them, don’t lie about them." },
    es: { format: "AMRAP 20 min",
      moves: ["5 dominadas", "10 flexiones", "15 sentadillas"],
      note: "Todas las rondas que puedas. Cuéntalas, y no hagas trampa." } },
  { id: "fran", name: "Fran", kind: "classic",
    en: { format: "21-15-9 · For time",
      moves: ["Thrusters 43/30 kg", "Pull-ups"],
      note: "Short, brutal, legendary. Lungs on fire guaranteed." },
    es: { format: "21-15-9 · Por tiempo",
      moves: ["Thrusters 43/30 kg", "Dominadas"],
      note: "Corto, brutal, legendario. Pulmones en llamas garantizados." } },
  { id: "moni", name: "Moni", kind: "club",
    en: { format: "AMRAP 12 min",
      moves: ["10 kettlebell swings 24/16 kg", "10 box jumps", "200 m run"],
      note: "Swing it, jump it, run it. Smile while you do it." },
    es: { format: "AMRAP 12 min",
      moves: ["10 kettlebell swings 24/16 kg", "10 saltos al cajón", "200 m carrera"],
      note: "Balancea, salta, corre. Y con una sonrisa." } },
  { id: "fafi", name: "Fafi", kind: "club",
    en: { format: "3 rounds · For time",
      moves: ["400 m run", "15 wall balls 9/6 kg", "20 sit-ups"],
      note: "Easy to read, hard to finish. Coffee is waiting at the end." },
    es: { format: "3 rondas · Por tiempo",
      moves: ["400 m carrera", "15 wall balls 9/6 kg", "20 abdominales"],
      note: "Fácil de leer, difícil de acabar. El café espera al final." } },
  { id: "sara", name: "Sara", kind: "club",
    en: { format: "EMOM 16 min",
      moves: ["Min 1 · 12 cal row", "Min 2 · 10 burpees", "Min 3 · 15 air squats", "Min 4 · Rest"],
      note: "Every minute on the minute. The rest minute is a gift — enjoy it." },
    es: { format: "EMOM 16 min",
      moves: ["Min 1 · 12 cal remo", "Min 2 · 10 burpees", "Min 3 · 15 sentadillas", "Min 4 · Descanso"],
      note: "Cada minuto, en el minuto. El minuto de descanso es un regalo: disfrútalo." } },
  { id: "albert", name: "Albert", kind: "club",
    en: { format: "5 rounds · For time",
      moves: ["10 deadlifts 70/50 kg", "10 push-ups", "20 walking lunges"],
      note: "Heavy, honest and steady. Nobody finishes alone." },
    es: { format: "5 rondas · Por tiempo",
      moves: ["10 peso muerto 70/50 kg", "10 flexiones", "20 zancadas"],
      note: "Pesado, honesto y constante. Aquí nadie acaba solo." } },
];
