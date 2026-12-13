export const samples = [
  [
    "The Orchard at Dusk",
    "Mira Sen",
    "Fiction",
    349,
    "After ten years away, Leela returns home to rescue the family orchard and finds a second set of keys.",
  ],
  [
    "Still Waters",
    "Arun Kale",
    "Travel",
    0,
    "Field notes from a journey along the lakes and rivers of central India.",
  ],
  [
    "A Room for Colour",
    "Nina Roy",
    "Design",
    499,
    "A practical guide to creating palettes, from a single pigment to an entire room.",
  ],
  [
    "The Last Monsoon",
    "Kabir Shah",
    "Fiction",
    299,
    "Two estranged brothers share a train journey as a storm shuts down the line.",
  ],
  [
    "Night Garden",
    "Sana Noor",
    "Poetry",
    0,
    "Poems about the city after midnight, told through the sounds of a small balcony garden.",
  ],
  [
    "The Paper Atlas",
    "Ira Bose",
    "Travel",
    249,
    "An illustrator revisits the places her grandfather marked on his hand-drawn maps.",
  ],
  [
    "Ways of Making",
    "Ashwin Rao",
    "Design",
    449,
    "Short essays on materials, tools and the patience of learning a craft.",
  ],
  [
    "The Long Way In",
    "Tara Patel",
    "Poetry",
    0,
    "A collection in three parts about leaving, returning and finding a place to stay.",
  ],
].map(([name, author, category, price, title], index) => ({
  _id: "sample-" + index,
  name,
  author,
  category,
  price,
  title,
}));

export function filterBooks(books, query, category) {
  const needle = query.trim().toLowerCase();
  return books.filter(
    (b) =>
      (category === "All" ||
        (category === "Free"
          ? b.price === 0 || b.category?.toLowerCase() === "free"
          : b.category === category)) &&
      [b.name, b.author, b.category, b.title].some((value) =>
        value?.toLowerCase().includes(needle),
      ),
  );
}
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Local storage can be unavailable in private windows. */
  }
}
export const api = import.meta.env?.VITE_API_URL?.replace(/\/$/, "") || "";
