"use client";

import { useState } from "react";
import { services } from "@/lib/site";

/** Services as an accordion: one open at a time. */
export default function Approach() {
  const [open, setOpen] = useState(0);
  return (
    <ul>
      {services.map((s, i) => (
        <li key={s.title} className="acc" data-open={open === i}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`svc-${i}`} onClick={() => setOpen(i)}>
              <span className="n">0{i + 1}</span>
              <span>{s.a} <em>{s.b}</em></span>
            </button>
          </h3>
          <div className="acc__body" id={`svc-${i}`}>
            <div><p>{s.text}</p></div>
          </div>
        </li>
      ))}
    </ul>
  );
}
