// Your first tool-using AI
// Let an AI call one function and explain the loop.
const items = [
  { id: 1, label: "Your first tool-using AI – item one", done: false },
  { id: 2, label: "Your first tool-using AI – item two", done: true },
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
