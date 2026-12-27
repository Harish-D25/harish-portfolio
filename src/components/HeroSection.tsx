import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImage from "@/assets/profile.png";

export default function HeroSection() {
  return (
    <section id="home" aria-labelledby="name" className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-8 pt-28 md:grid-cols-[1.35fr_1fr] md:px-12 md:pb-16 md:pt-36">
      <div>
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent" /> Open to internships · Chennai or remote
        </p>
        <h1 id="name" className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-8xl">Harish D</h1>
        <p className="my-5 text-xl font-medium text-foreground sm:text-2xl">Data analytics &amp; machine learning</p>
        <p className="max-w-xl text-base leading-relaxed text-foreground/75 lg:text-lg">
          I’m finishing my M.Sc. in Applied Data Science at SRM IST. At Decathlon, I used sales and customer data to recommend seven PIN codes for outreach. In my traffic simulator, I test how long drivers wait for a green light.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 text-sm font-semibold">
          <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-accent-foreground transition hover:bg-accent/90">Explore my work <ArrowDown size={17} /></a>
          <a href="https://github.com/harishd-dev" className="inline-flex items-center gap-1 hover:text-accent">GitHub <ArrowUpRight size={16} /></a>
          <a href="https://www.linkedin.com/in/harishd-dev/" className="inline-flex items-center gap-1 hover:text-accent">LinkedIn <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="relative isolate mx-auto w-full max-w-xs overflow-hidden rounded-3xl md:max-w-md">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 aspect-square rounded-full bg-accent/10" />
        <img src={profileImage} alt="Harish D" className="mx-auto h-64 w-full object-contain object-bottom md:h-[26rem] lg:h-[31rem]" />
      </div>
    </section>
  );
}
