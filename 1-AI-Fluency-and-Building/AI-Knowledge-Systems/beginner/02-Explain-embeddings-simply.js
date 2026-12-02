// Explain embeddings simply
// A one-page visual and a tiny demo.
const items = [
  { id: 1, label: "Explain embeddings simply – item one", done: false },
  { id: 2, label: "Explain embeddings simply – item two", done: true },
];

function summary(list) {
  const done = list.filter((i) => i.done).length;
  return `${done}/${list.length} complete`;
}

function toggle(list, id) {
  return list.map((i) => (i.id === id ? { ...i, done: !i.done } : i));
}

console.log(summary(items));
console.log(summary(toggle(items, 1)));
