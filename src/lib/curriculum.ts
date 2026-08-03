// The curriculum is a short, ordered list of word sets. Each set is five words,
// following the whole-word approach: one word at a time, big, spoken aloud.
// `show` is what appears on screen; `say` is what the voice speaks. They are
// usually identical in English, but stay separate fields so a word whose
// spelling misleads the speech engine can be respelled without changing the
// flashcard.

export type WordSet = {
  id: string;
  title: string;
  words: { show: string; say: string }[];
};

export const curriculum: WordSet[] = [
  {
    id: "family",
    title: "The family",
    words: [
      { show: "mama", say: "mama" },
      { show: "dada", say: "dada" },
      { show: "baby", say: "baby" },
      { show: "grandma", say: "grandma" },
      { show: "brother", say: "brother" },
    ],
  },
  {
    id: "body",
    title: "The body",
    words: [
      { show: "hand", say: "hand" },
      { show: "foot", say: "foot" },
      { show: "eye", say: "eye" },
      { show: "nose", say: "nose" },
      { show: "mouth", say: "mouth" },
    ],
  },
  {
    id: "animals",
    title: "The animals",
    words: [
      { show: "dog", say: "dog" },
      { show: "cat", say: "cat" },
      { show: "bird", say: "bird" },
      { show: "fish", say: "fish" },
      { show: "cow", say: "cow" },
    ],
  },
  {
    id: "colors",
    title: "The colors",
    words: [
      { show: "red", say: "red" },
      { show: "blue", say: "blue" },
      { show: "green", say: "green" },
      { show: "yellow", say: "yellow" },
      { show: "black", say: "black" },
    ],
  },
  {
    id: "food",
    title: "The food",
    words: [
      { show: "milk", say: "milk" },
      { show: "bread", say: "bread" },
      { show: "water", say: "water" },
      { show: "apple", say: "apple" },
      { show: "cheese", say: "cheese" },
    ],
  },
];
