import { useEffect, useState } from "react";
import { api } from "../api";
import { BotanicalSprig } from "./BotanicalMark";

export default function FactCard() {
  const [fact, setFact] = useState(null);

  useEffect(() => {
    api.factOfTheDay().then(setFact).catch(() => {});
  }, []);

  return (
    <div className="sage-card reminder-card">
      <div className="kicker" style={{ justifyContent: "center", marginBottom: 12 }}>
        A GENTLE REMINDER
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <BotanicalSprig size={108} />
      </div>
      <p className="reminder-quote">
        You are a person.
        <br />
        Not a set of numbers.
      </p>
      {fact && (
        <p className="reminder-sub">{fact.text}</p>
      )}
    </div>
  );
}
