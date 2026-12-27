export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto grid max-w-7xl gap-5 border-t px-6 pt-20 md:grid-cols-3 md:px-12">
      <h2 id="about-heading" className="section-heading">About me</h2>
      <p className="max-w-3xl text-lg leading-8 text-foreground/80 md:col-span-2">
        I worked part-time through both my degrees. Handling orders and returns made me curious about the numbers behind a shift. When two stores have different sales totals, are more people buying, or is each customer buying more? That’s the kind of question I like to take from a spreadsheet to a conversation with the people making the decision.
      </p>
    </section>
  );
}
