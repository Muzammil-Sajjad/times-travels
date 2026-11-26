"use client";

import { useRequest } from "./RequestProvider";

export default function DestinationActions({ holidays, destName }) {
  const { openRequest } = useRequest();
  return (
    <ul className="trips">
      {holidays.map((h) => (
        <li key={h.name}>
          <div>
            <h3>{h.name}</h3>
            <p>{h.days} · {h.includes.join(", ")}</p>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => openRequest({ title: `I am interested in the "${h.name}" holiday`, lines: [`Destination: ${destName}`, `Length: ${h.days}`] })}
          >
            Request price
          </button>
        </li>
      ))}
    </ul>
  );
}
