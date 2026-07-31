// The curriculum is a short, ordered list of word sets. Each set is five words,
// following the whole-word approach: one word at a time, big, spoken aloud.
// Display text drops acute accents to simplify the recognition target; the
// spoken form keeps them. "ñ" stays because it is its own letter.

export type WordSet = {
  id: string;
  title: string;
  words: { show: string; say: string }[];
};

export const curriculum: WordSet[] = [
  {
    id: "familia",
    title: "La familia",
    words: [
      { show: "mama", say: "mamá" },
      { show: "papa", say: "papá" },
      { show: "bebe", say: "bebé" },
      { show: "abuela", say: "abuela" },
      { show: "hermano", say: "hermano" },
    ],
  },
  {
    id: "cuerpo",
    title: "El cuerpo",
    words: [
      { show: "mano", say: "mano" },
      { show: "pie", say: "pie" },
      { show: "ojo", say: "ojo" },
      { show: "nariz", say: "nariz" },
      { show: "boca", say: "boca" },
    ],
  },
  {
    id: "animales",
    title: "Los animales",
    words: [
      { show: "perro", say: "perro" },
      { show: "gato", say: "gato" },
      { show: "pajaro", say: "pájaro" },
      { show: "pez", say: "pez" },
      { show: "vaca", say: "vaca" },
    ],
  },
  {
    id: "colores",
    title: "Los colores",
    words: [
      { show: "rojo", say: "rojo" },
      { show: "azul", say: "azul" },
      { show: "verde", say: "verde" },
      { show: "amarillo", say: "amarillo" },
      { show: "negro", say: "negro" },
    ],
  },
  {
    id: "comida",
    title: "La comida",
    words: [
      { show: "leche", say: "leche" },
      { show: "pan", say: "pan" },
      { show: "agua", say: "agua" },
      { show: "manzana", say: "manzana" },
      { show: "queso", say: "queso" },
    ],
  },
];
