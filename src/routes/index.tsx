import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Star, Mail } from "lucide-react";
import hero from "@/assets/hero-2.jpg";
import dunes from "@/assets/hero-2.jpg";
import canyon from "@/assets/img-canyon.jpg";
import boat from "@/assets/img-boat.jpg";
import fjord from "@/assets/img-fjord.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="px-6 md:px-12">
      {/* Hero slider */}
      <section className="relative -mx-6 md:-mx-12">
        <div className="relative h-[60vh] min-h-[480px] w-full overflow-hidden">
          <img
            src={hero}
            alt="Desert at sunset"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
            <ChevronLeft size={36} strokeWidth={1} />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
            <ChevronRight size={36} strokeWidth={1} />
          </button>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-2xl py-20 text-center">
        <p className="font-display text-[11px] leading-[1.9] tracking-[0.3em] text-white/70">
          TRAVELING IS EMBARKING ON A JOURNEY OR AN ADVENTURE SOMEWHERE BY VARIOUS MEANS OF
          TRANSPORTATION. IT COULD BE AN EXPLORATION TO SOMEWHERE NEW, PLANNED OR UNPLANNED, TO
          MEET NEW PEOPLE, NEW THINGS AND NEW PLACES. THERE ARE DIFFERENT TYPES OF ADVENTURES
          WAITING FOR YOU TO EXPLORE.
        </p>
      </section>

      {/* Feature grid */}
      <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 pb-16 md:grid-cols-2">
        <FeatureCard img={dunes} title="PRONE TO WANDER" />
        <FeatureCard img={canyon} title="EXPLORE MORE" />
        <FeatureCard img={fjord} title="ENJOY YOUR JOURNEY" />
        <div className="flex flex-col justify-center space-y-6">
          <p className="font-display text-[11px] leading-[2] tracking-[0.25em] text-white/70">
            TRAVELING IS EMBARKING ON A JOURNEY OR AN ADVENTURE SOMEWHERE BY VARIOUS MEANS OF
            TRANSPORTATION. IT COULD BE AN EXPLORATION TO SOMEWHERE NEW, PLANNED OR UNPLANNED, TO
            MEET NEW PEOPLE, NEW THINGS AND NEW PLACES.
          </p>
          <p className="font-display text-[11px] leading-[2] tracking-[0.25em] text-white/70">
            THERE ARE LOTS OF PLACES TO EXPLORE. PLACES COULD BE URBAN OR SUBURBAN. SOME PEOPLE
            LOVE TO BE IN NATURE TO FREE THEIR MINDS AND REFRESH THEIR SOULS, BUT SOME LIKE TO BE
            IN THE CITY.
          </p>
          <Link
            to="/projects"
            className="font-display self-start border-b border-white/40 pb-1 text-[10px] tracking-[0.4em] text-white/80 hover:text-white"
          >
            S E E   P R O J E C T S
          </Link>
        </div>
      </section>

      {/* Boat hero */}
      <section className="-mx-6 md:-mx-12">
        <img src={boat} alt="Boat on misty lake" className="h-[60vh] w-full object-cover" loading="lazy" />
      </section>
    </div>
  );
}

function FeatureCard({ img, title }: { img: string; title: string }) {
  return (
    <article className="group">
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <h3 className="font-display text-sm tracking-[0.4em] text-white">{title}</h3>
        <div className="flex gap-2 text-white/50">
          <Star size={12} strokeWidth={1} />
          <Mail size={12} strokeWidth={1} />
        </div>
      </div>
    </article>
  );
}
