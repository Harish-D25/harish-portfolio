import { ArrowUpRight, BarChart3, TrafficCone, Monitor, CalendarDays } from "lucide-react";

const work = [
  {
    name: "Decathlon", area: "Retail analytics", icon: BarChart3,
    question: "Where should our store focus its outreach?",
    detail: "I compared four stores on turnover, margin, average basket value and units per basket. I broke down sales by sport and channel, then used customer locations to identify seven PIN codes for outreach. I presented my forecasts for the first three quarters of 2027 to the store manager.",
    tools: "Tableau · Google Sheets · Forecasting",
    links: [["My role at Decathlon", "#timeline"]],
  },
  {
    name: "TrafficRL 2.0", area: "Reinforcement learning", icon: TrafficCone,
    question: "When should a traffic signal change?",
    detail: "I trained a Double DQN at a simulated four-way junction and compared it with a fixed timer and a 625-state Q-learning agent. I tracked wait time, queue length and vehicles cleared. I exported the model to ONNX and served it with FastAPI.",
    tools: "Python · PyTorch · ONNX Runtime · FastAPI",
    links: [["Run simulation", "https://trafficrl2-0.vercel.app/"], ["Overview", "https://frontend-of-trafficrl2-0.vercel.app/"], ["Code", "https://github.com/harishd-dev/trafficrl2.0"]],
  },
  {
    name: "LYRA", area: "Desktop automation", icon: Monitor,
    question: "What happens if a task stops halfway?",
    detail: "I built a Windows assistant that saves task history and checkpoints. A user can review a sensitive action before it runs and pick up interrupted work. The Python backend sends progress updates to the desktop window over WebSockets.",
    tools: "Python · FastAPI · React · Tauri",
    links: [["Walkthrough", "https://github.com/harishd-dev/lyra-popup#how-a-request-moves-through-lyra"], ["Code", "https://github.com/harishd-dev/lyra-popup"]],
  },
  {
    name: "ChronoGrid", area: "Time and attendance", icon: CalendarDays,
    question: "How many hours did I actually work?",
    detail: "I built a timesheet that deducts breaks, tracks leave and recalculates six attendance metrics when a shift changes. It stores entries offline, syncs with Supabase and exports reports to Excel, CSV and PDF.",
    tools: "Next.js · TypeScript · Supabase",
    links: [["Open app", "https://chronogrid-v2.vercel.app/login"], ["Code", "https://github.com/harishd-dev/chronogrid-v2.0"]],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="work-heading" className="section border-t border-border">
      <h2 id="work-heading" className="section-heading">Selected work</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {work.map(({ name, area, icon: Icon, question, detail, tools, links }) => (
          <article className="flex flex-col rounded-2xl border bg-card p-6 lg:p-9" key={name}>
            <div className="mb-7 flex items-center gap-3 text-sm font-medium text-accent">
              <Icon size={20} aria-hidden="true" /> {area}
            </div>
            <h3 className="text-2xl font-bold lg:text-3xl">{name}</h3>
            <p className="mb-2 mt-4 font-semibold">{question}</p>
            <p className="mb-6 leading-7 text-foreground/75">{detail}</p>
            <p className="mt-auto text-sm text-foreground/70">{tools}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t pt-5">
              {links.map(([label, href]) => (
                <a key={label} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-accent" href={href} aria-label={name + " · " + label}>
                  {label}<ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
