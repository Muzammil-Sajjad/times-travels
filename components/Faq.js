import { FAQ } from "@/lib/config";

export default function Faq() {
  return (
    <div className="faq">
      {FAQ.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
