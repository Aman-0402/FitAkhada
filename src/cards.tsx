import { Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { whatsappUrl } from "./logic.js";
import { PLACE } from "./site";

/** Whether the gym is open now by Indian time: Monday to Saturday, 5 am to 10 pm. */
function openNow() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  return now.getDay() !== 0 && now.getHours() >= 5 && now.getHours() < 22;
}

const ASK = ["Can I come for a free trial today?", "Which batch has the fewest people?", "Is there a woman trainer?"];
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;

export function ContactCards() {
  const open = openNow();
  const card = "flex flex-col items-start rounded-xl border border-line bg-card p-6";
  const hello = (text: string) => whatsappUrl(PLACE.phone, `Hello ${PLACE.name}. ${text}`);
  return (
    <section className="wrap grid gap-5 py-16 lg:grid-cols-3">
      <div className={card} data-reveal>
        <Clock className="text-volt" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-bold uppercase">Hours</h2>
        <p className="mt-2 text-lg">{PLACE.hoursText}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 font-bold">
          <span className={`size-2.5 rounded-full ${open ? "bg-volt" : "bg-muted"}`} aria-hidden />
          {open ? "Open now" : "Closed now. You can still send a message."}
        </p>
      </div>
      <div className={card} data-reveal>
        <MapPin className="text-volt" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-bold uppercase">Address</h2>
        <p className="mt-2 text-lg text-muted">{PLACE.address}</p>
        <div className="mt-auto pt-4">
          <a className="btn" href={directions} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>
      </div>
      <div className={card} data-reveal>
        <MessageCircle className="text-volt" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-bold uppercase">Ask on WhatsApp</h2>
        <p className="mt-2 text-muted">Tap a question, or write your own.</p>
        <ul className="mt-3 grid w-full gap-2">
          {ASK.map((q) => (
            <li key={q}>
              <a className="ask" href={hello(q)} target="_blank" rel="noreferrer"><Check size={16} aria-hidden className="shrink-0 text-volt" />{q}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn-volt mt-4" href={hello("I have a question.")} target="_blank" rel="noreferrer">Write my own</a>
      </div>
    </section>
  );
}
