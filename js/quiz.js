"use strict";

const quizQuestions = [
  {
    question: "How do you want to feel when you wear a scent?",
    answers: [
      { text: "Confident and bold", result: "marlow-50" },
      { text: "Soft and romantic", result: "elan-50" },
      { text: "Fresh and light", result: "floral-3" },
      { text: "Warm and cosy", result: "oil-10" },
    ],
  },
  {
    question: "Which setting sounds most like you?",
    answers: [
      { text: "A night out in the city", result: "marlow-50" },
      { text: "A garden brunch", result: "elan-50" },
      { text: "A walk on a sunny day", result: "floral-3" },
      { text: "A quiet evening at home", result: "oil-10" },
    ],
  },
  {
    question: "Pick a scent family.",
    answers: [
      { text: "Woody and amber", result: "marlow-50" },
      { text: "Floral and sweet", result: "elan-50" },
      { text: "Clean and citrus", result: "floral-3" },
      { text: "Vanilla and musk", result: "oil-10" },
    ],
  },
  {
    question: "When do you wear fragrance the most?",
    answers: [
      { text: "Evenings and special occasions", result: "marlow-50" },
      { text: "Dates and celebrations", result: "elan-50" },
      { text: "Every day, on the go", result: "floral-3" },
      { text: "Whenever I want to feel comforted", result: "oil-10" },
    ],
  },
];

const quizResults = {
  "marlow-50":
    "Bold, warm and unforgettable. Marlow is made for people who walk into a room and are remembered after they leave.",
  "elan-50":
    "Soft, floral and romantic. Élan is for people who love beautiful details and a little elegance every day.",
  "floral-3":
    "Light, fresh and easy. The Floral roll-on goes wherever you go and keeps you feeling fresh all day.",
  "oil-10":
    "Rich, warm and close to the skin. Our Perfume Oil is a quiet, comforting scent that is just yours.",
};