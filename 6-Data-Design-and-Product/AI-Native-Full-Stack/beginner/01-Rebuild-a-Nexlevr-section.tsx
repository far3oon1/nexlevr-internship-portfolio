// Rebuild a Nexlevr section
// Copy one section of nexlevr.app from scratch.
import React, { useState } from "react";

type Item = { id: number; label: string; done: boolean };

export default function TaskBoard(): JSX.Element {
  const [items, setItems] = useState<Item[]>([
    { id: 1, label: "Rebuild a Nexlevr section – item one", done: false },
    { id: 2, label: "Rebuild a Nexlevr section – item two", done: true },
  ]);

  const toggle = (id: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  return (
    <section aria-label="Rebuild a Nexlevr section">
      <h2>Rebuild a Nexlevr section</h2>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <label>
              <input type="checkbox" checked={i.done} onChange={() => toggle(i.id)} />
              {i.label}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
