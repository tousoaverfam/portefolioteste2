import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import hero from "@/assets/img-boat.jpg";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <section className="relative h-[45vh] min-h-[360px] w-full overflow-hidden">
        <img src={hero} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="font-display text-3xl md:text-5xl tracking-[0.5em] text-white">
            CONTACT
          </h1>
          <p className="mt-4 font-display text-[11px] tracking-[0.4em] text-white/80">
            S A Y   H E L L O
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 py-20 md:grid-cols-2 md:px-12">
        <div className="space-y-10">
          <div>
            <p className="font-display text-[10px] tracking-[0.5em] text-white/55">
              L E T ' S   T A L K
            </p>
            <h2 className="mt-4 font-serif-display text-4xl md:text-5xl text-white">
              Collaborations,<br />commissions &amp; coffee.
            </h2>
          </div>

          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <Mail size={16} strokeWidth={1} className="mt-1 text-white/60" />
              <div>
                <p className="font-display text-[10px] tracking-[0.4em] text-white/50">EMAIL</p>
                <p className="mt-1 font-display text-sm tracking-[0.2em] text-white">
                  hello@bloggerdesign.com
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <MapPin size={16} strokeWidth={1} className="mt-1 text-white/60" />
              <div>
                <p className="font-display text-[10px] tracking-[0.4em] text-white/50">STUDIO</p>
                <p className="mt-1 font-display text-sm tracking-[0.2em] text-white">
                  Lisbon, Portugal
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-6"
        >
          <Field label="NAME" name="name" />
          <Field label="EMAIL" name="email" type="email" />
          <Field label="SUBJECT" name="subject" />
          <div className="space-y-2">
            <label className="font-display text-[10px] tracking-[0.4em] text-white/50">
              MESSAGE
            </label>
            <textarea
              rows={5}
              className="w-full border-b border-white/20 bg-transparent py-2 font-display text-sm tracking-[0.1em] text-white outline-none focus:border-white/60"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-3 border border-white/20 px-6 py-4 font-display text-[11px] tracking-[0.4em] text-white/80 transition hover:bg-white/5 hover:text-white"
          >
            <Send size={14} strokeWidth={1} />
            {sent ? "S E N T" : "S E N D   M E S S A G E"}
          </button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="font-display text-[10px] tracking-[0.4em] text-white/50">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full border-b border-white/20 bg-transparent py-2 font-display text-sm tracking-[0.1em] text-white outline-none focus:border-white/60"
      />
    </div>
  );
}