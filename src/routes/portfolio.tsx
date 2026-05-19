import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/img-canyon.jpg";
import a from "@/assets/img-road.jpg";
import b from "@/assets/img-boat.jpg";
import c from "@/assets/img-fjord.jpg";
import d from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
});

const works = [
  { img: a, tag: "BRAND", title: "NORTHERN ROUTES", year: "2024" },
  { img: b, tag: "EDITORIAL", title: "STILL WATERS", year: "2024" },
  { img: c, tag: "PHOTOGRAPHY", title: "RED IN THE FOG", year: "2023" },
  { img: d, tag: "ART DIRECTION", title: "DUNES AT DUSK", year: "2023" },
  { img: hero, tag: "FILM", title: "CANYON STUDY", year: "2022" },
];

function Portfolio() {
  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-6 pt-20 pb-12 text-center md:px-12">
        <p className="font-display text-[10px] tracking-[0.5em] text-white/55">
          S E L E C T E D   W O R K
        </p>
        <h1 className="mt-6 font-serif-display text-5xl md:text-7xl text-white">
          A quiet record of made things.
        </h1>
        <p className="mt-8 mx-auto max-w-xl font-display text-[11px] leading-[2] tracking-[0.25em] text-white/65">
          A LIVING ARCHIVE OF BRAND, EDITORIAL AND PHOTOGRAPHIC WORK MADE BETWEEN COMMISSIONS,
          STUDIO HOURS AND TIME ON THE ROAD.
        </p>
      </section>

      <section className="mx-auto max-w-[1500px] space-y-24 px-6 pb-24 md:px-12">
        {works.map((w, i) => (
          <article
            key={w.title}
            className={`grid grid-cols-1 items-center gap-10 md:grid-cols-12 ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="md:col-span-8 overflow-hidden">
              <img
                src={w.img}
                alt={w.title}
                className="h-[560px] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-4 space-y-4">
              <p className="font-display text-[10px] tracking-[0.45em] text-white/55">
                {w.tag} · {w.year}
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl text-white">
                {w.title}
              </h2>
              <p className="font-display text-[11px] leading-[2] tracking-[0.2em] text-white/65">
                A SHORT NOTE ON THE BRIEF, THE PROCESS AND THE OUTCOME — REPLACE WITH YOUR OWN
                STORY AND ROLE ON THE PROJECT.
              </p>
              <a
                href="#"
                className="inline-block border-b border-white/40 pb-1 font-display text-[10px] tracking-[0.4em] text-white/80 hover:text-white"
              >
                V I E W   C A S E
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}