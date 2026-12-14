const QUESTIONS = [
  {
    id: 1,
    type: "pg",
    question: { math: "\\int_0^1 2x\\,dx" },
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "1" },
      { id: "c", text: "2" },
      { id: "d", text: "4" }
    ],
    answer: "b",
    score: 10
  },
  {
    id: 2,
    type: "pg",
    question: { text: "Perhatikan gambar segitiga siku-siku berikut. Panjang sisi miring adalah...", img: "https://via.placeholder.com/300x150?text=Segitiga+siku-siku+sisi+3+dan+4" },
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "6" },
      { id: "c", text: "7" },
      { id: "d", text: "8" }
    ],
    answer: "a",
    score: 10
  },
  {
    id: 3,
    type: "true-false",
    question: { math: "3^2 + 4^2 = 5^2" },
    options: [
      { id: "true", text: "Benar" },
      { id: "false", text: "Salah" }
    ],
    answer: "true",
    score: 10
  },
  {
    id: 4,
    type: "matching",
    question: { text: "Pasangkan rumus matematika berikut dengan namanya:" },
    options: [
      { id: "p1", left: { math: "\\pi r^2" }, choices: ["Luas Lingkaran", "Keliling Lingkaran", "Volume Bola"] },
      { id: "p2", left: { math: "a^2 + b^2 = c^2" }, choices: ["Teorema Pythagoras", "Hukum Newton", "Rumus ABC"] },
      { id: "p3", left: { math: "4 \\times s" }, choices: ["Keliling Persegi", "Luas Persegi", "Keliling Persegi Panjang"] }
    ],
    answer: { p1: "Luas Lingkaran", p2: "Teorema Pythagoras", p3: "Keliling Persegi" },
    score: 15
  },
  {
    id: 5,
    type: "multiple",
    question: { text: "Manakah yang merupakan bilangan prima? (Pilih semua yang benar)" },
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "3" },
      { id: "c", text: "4" },
      { id: "d", text: "5" },
      { id: "e", text: "7" }
    ],
    answer: ["a", "b", "d", "e"],
    score: 10
  },
  {
    id: 6,
    type: "pg",
    question: { math: "\\text{Turunan dari } f(x) = x^3 \\text{ adalah...}" },
    options: [
      { id: "a", math: "x^2" },
      { id: "b", math: "2x^2" },
      { id: "c", math: "3x^2" },
      { id: "d", math: "3x" }
    ],
    answer: "c",
    score: 10
  },
  {
    id: 7,
    type: "true-false",
    question: { text: "Berdasarkan gambar grafik fungsi kuadrat di bawah, pernyataan 'Grafik ini membuka ke atas' adalah:", img: "https://via.placeholder.com/300x150?text=Grafik+Parabola+Membuka+Ke+Atas+(y=x^2)" },
    options: [
      { id: "true", text: "Benar" },
      { id: "false", text: "Salah" }
    ],
    answer: "true",
    score: 10
  },
  {
    id: 8,
    type: "matching",
    question: { text: "Pasangkan negara dengan ibukotanya:" },
    options: [
      { id: "p1", left: { text: "Indonesia" }, choices: ["Kuala Lumpur", "Jakarta", "Manila"] },
      { id: "p2", left: { text: "Jepang" }, choices: ["Seoul", "Beijing", "Tokyo"] },
      { id: "p3", left: { text: "Prancis" }, choices: ["London", "Paris", "Berlin"] }
    ],
    answer: { p1: "Jakarta", p2: "Tokyo", p3: "Paris" },
    score: 15
  },
  {
    id: 9,
    type: "multiple",
    question: { math: "\\text{Manakah yang merupakan akar dari persamaan } x^2 - 5x + 6 = 0?" },
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "2" },
      { id: "c", text: "3" },
      { id: "d", text: "4" }
    ],
    answer: ["b", "c"],
    score: 10
  },
  {
    id: 10,
    type: "multiple",
    question: { text: "Perhatikan gambar lingkaran berikut. Jika $r = 7$ dan $\\pi = \\frac{22}{7}$, manakah pernyataan yang benar?", img: "https://via.placeholder.com/300x150?text=Lingkaran+dengan+jari-jari+r=7" },
    options: [
      { id: "a", math: "\\text{Luasnya adalah } 154" },
      { id: "b", math: "\\text{Kelilingnya adalah } 44" },
      { id: "c", math: "\\text{Luasnya adalah } 144" },
      { id: "d", math: "\\text{Diameternya adalah } 14" }
    ],
    answer: ["a", "b", "d"],
    score: 10
  }
];