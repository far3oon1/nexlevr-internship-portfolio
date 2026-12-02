// Optimise your own site
// Fix the top performance issues.
const items = [
  { id: 1, label: "Optimise your own site – item one", done: false },
  { id: 2, label: "Optimise your own site – item two", done: true },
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
