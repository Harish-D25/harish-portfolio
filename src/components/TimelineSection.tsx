const milestones = [
  ["2026", "Omni Sport Advisor · Decathlon Sports India", "Kilambakkam, Chennai · Part-time", "I handled over 6,000 transactions as well as returns and exchanges. Across 5,847 tracked transactions, I recorded a 98.5% “Very Satisfied” rating and a 74.4% customer opt-in rate."],
  ["2025 – 2027 (expected)", "M.Sc. Applied Data Science", "SRM Institute of Science and Technology · Kattankulathur", "My final semester brings together my work in statistics, machine learning and data visualisation."],
  ["2022 – 2025", "B.Sc. Computer Science", "Tagore College of Arts and Science · University of Madras", "I worked part-time as a crew member at McDonald’s during my degree and took part in the 2025 Brilliant Bharath Hackathon at Kalpakkam."],
];

export default function TimelineSection() {
  return (
    <section id="timeline" aria-label="Experience and education" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
      {milestones.map(([years, title, place, detail]) => (
        <article key={years} className="grid gap-4 border-t py-7 md:grid-cols-3">
          <p className="text-sm font-semibold text-accent">{years}</p>
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="my-2 font-medium">{place}</p>
            <p className="max-w-3xl leading-7 text-foreground/75">{detail}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
