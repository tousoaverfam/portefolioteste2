import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import road from "@/assets/img-road.jpg";
import dunes from "@/assets/hero-2.jpg";
import forest from "@/assets/img-fjord.jpg";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
      <div className="relative">
        <img
          src={portrait}
          alt="Portrait"
          className="h-[60vh] w-full object-cover"
          width={1200}
          height={800}
        />
        <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
          <ChevronLeft size={32} strokeWidth={1} />
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
          <ChevronRight size={32} strokeWidth={1} />
        </button>
      </div>

      <div className="my-12 h-px w-full bg-white/10" />

      <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <img src={road} alt="" className="h-44 w-full object-cover" loading="lazy" />
        <img src={dunes} alt="" className="h-44 w-full object-cover" loading="lazy" />
        <p className="font-display text-[11px] leading-[2] tracking-[0.25em] text-white/75">
          TRAVELING IS EMBARKING ON A JOURNEY OR AN ADVENTURE SOMEWHERE BY VARIOUS MEANS OF
          TRANSPORTATION. IT COULD BE AN EXPLORATION TO SOMEWHERE NEW, PLANNED OR UNPLANNED, TO
          MEET NEW PEOPLE, NEW THINGS AND NEW PLACES.
        </p>
      </section>

      <section className="mt-12 space-y-6">
        <p className="font-display text-[11px] leading-[2.2] tracking-[0.25em] text-white/75">
          TRAVELING IS EMBARKING ON A JOURNEY OR AN ADVENTURE SOMEWHERE BY VARIOUS MEANS OF
          TRANSPORTATION. IT COULD BE AN EXPLORATION TO SOMEWHERE NEW, PLANNED OR UNPLANNED, TO
          MEET NEW PEOPLE, NEW THINGS AND NEW PLACES. THERE ARE DIFFERENT TYPES OF ADVENTURES
          WAITING FOR YOU TO EXPLORE. THERE ARE LOTS OF PLACES TO EXPLORE. PLACES COULD BE URBAN
          OR SUBURBAN. SOME PEOPLE LOVE TO BE IN NATURE TO FREE THEIR MINDS AND REFRESH THEIR
          SOULS, BUT SOME LIKE TO BE IN THE CITY.
        </p>
        <p className="font-display text-[11px] leading-[2.2] tracking-[0.25em] text-white/75">
          IT CAN BE INCREDIBLY ENJOYABLE LOOKING BACK ON WHAT YOU HAVE DONE WHEN YOU TRAVELED.
          THESE MEMORIES ARE PRECIOUS. THE WORLD HAS A GREAT NUMBER OF PLACES AND ADVENTURES FOR
          YOU TO EXPLORE. DON'T LIMIT YOURSELF TO YOUR LITTLE WORLD, EXPLORE THE WORLD. GO SEE
          THE WORLD WITH YOUR OWN EYES.
        </p>
      </section>

      <section className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2">
        <p className="font-display text-[11px] leading-[2.2] tracking-[0.25em] text-white/75">
          TRAVELING IS EMBARKING ON A JOURNEY OR AN ADVENTURE SOMEWHERE BY VARIOUS MEANS OF
          TRANSPORTATION. IT COULD BE AN EXPLORATION TO SOMEWHERE NEW, PLANNED OR UNPLANNED, TO
          MEET NEW PEOPLE, NEW THINGS AND NEW PLACES. THERE ARE LOTS OF PLACES TO EXPLORE.
          PLACES COULD BE URBAN OR SUBURBAN. SOME PEOPLE LOVE TO BE IN NATURE TO FREE THEIR MINDS
          AND REFRESH THEIR SOULS, BUT SOME LIKE TO BE IN THE CITY.
        </p>
        <img src={forest} alt="" className="h-[520px] w-full object-cover" loading="lazy" />
      </section>
    </div>
  );
}