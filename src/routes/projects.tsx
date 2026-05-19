import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import a from "@/assets/img-road.jpg";
import b from "@/assets/img-fjord.jpg";
import c from "@/assets/hero-2.jpg";
import d from "@/assets/img-canyon.jpg";
import e from "@/assets/img-boat.jpg";
import f from "@/assets/portrait.jpg";

export const Route = createFileRoute("/projects")({
  component: Projects,
});

const items = [
  { img: a, kicker: "PRONE TO WANDER", title: "OCTOBER", year: "2019" },
  { img: b, kicker: "TRAVEL TO LIVE", title: "NOVEMBER", year: "2019" },
  { img: c, kicker: "EXPLORE MORE", title: "DECEMBER", year: "2019" },
  { img: d, kicker: "MAKE YOUR MOVE", title: "LET'S GO\nSOMEWHERE", year: "" },
  { img: e, kicker: "ENJOY YOUR JOURNEY", title: "SEPTEMBER", year: "2019" },
  { img: f, kicker: "EXPLORE MORE", title: "GETTING\nLOST IS\nNOT A WASTE\nOF TIME", year: "" },
];

function Projects() {
  return (
    <div>
      <section className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
        <img src={hero1} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="font-display text-3xl md:text-5xl tracking-[0.5em] text-white">
            PROJECTS
          </h1>
          <p className="mt-4 font-display text-[11px] tracking-[0.4em] text-white/80">
            A   C O L L E C T I O N
          </p>
        </div>
        <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80">
          <ChevronLeft size={32} strokeWidth={1} />
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80">
          <ChevronRight size={32} strokeWidth={1} />
        </button>
      </section>

      <section className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-6 py-16 sm:grid-cols-2 md:grid-cols-3 md:px-12">
        {items.map((it, i) => (
          <article key={i} className="group relative overflow-hidden">
            <img
              src={it.img}
              alt={it.kicker}
              className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 text-center text-white">
              <p className="font-display text-[10px] tracking-[0.45em] text-white/80">
                {it.kicker}
              </p>
              <h2 className="mt-3 whitespace-pre-line font-display text-2xl tracking-[0.35em]">
                {it.title}
              </h2>
              {it.year && (
                <p className="mt-2 font-display text-[10px] tracking-[0.4em] text-white/70">
                  {it.year}
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}