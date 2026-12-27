import { ArrowUpRight } from "lucide-react";

const badges = [
  ["AWS Academy","Machine Learning for Natural Language Processing","Oct 2026","eb7ead84-a475-4fc4-8dc1-463292ee57cd"],
  ["AWS Academy","Generative AI Foundations","Oct 2026","9c10d3bd-13b9-40a8-a69e-0aa8c118ee32"],
  ["AWS Academy","Machine Learning Foundations","Oct 2026","4cf187ae-e5a7-4ba9-b1bd-f31f39daf9f2"],
  ["AWS Educate","Getting Started with Storage","Jun 2026","7bf52f64-2eb9-4dbe-8340-6238c37988a2"],
  ["AWS Educate","Introduction to Cloud 101","Jun 2026","cd1565ef-ec63-4e29-bc51-b27b05747fe1"],
  ["AWS Academy","Data Engineering","Dec 2025","afbd64f4-ab94-4dae-b79f-bae64a763ce4"],
  ["IBM SkillsBuild","Getting Started with Artificial Intelligence","Feb 2025","135f1bbc-87c5-42de-8e13-7207fd2431fd"],
  ["IBM SkillsBuild","Journey to Cloud: Envisioning Your Solution","Sep 2024","179d850d-57e0-401b-9b69-7135245d342f"],
];

export default function CredentialsSection() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="section border-t">
      <h2 id="credentials-heading" className="section-heading">Training &amp; badges</h2>
      <p className="mt-5 max-w-2xl leading-7 text-foreground/75">
        I completed two virtual internships with EduSkills Foundation using the AWS Academy curriculum. I earned Grade O (Outstanding) in both.
      </p>
      <div className="my-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border bg-card p-6">
          <p className="text-sm text-accent">Aug – Oct 2026 · Eight weeks</p>
          <h3 className="my-3 text-xl font-bold">Gen AI Virtual Internship</h3>
          <p className="mb-5 leading-7 text-foreground/75">I trained models in Amazon SageMaker AI and JupyterLab and explored natural language processing.</p>
          <a className="inline-flex items-center gap-1 text-sm font-semibold hover:text-accent" href="https://certificate.eduskillsfoundation.org/verify/4aedb7cdff06e4dd3c90/4aedb7cdff06e4dd3c90">Verify certificate <ArrowUpRight size={16} /></a>
        </article>
        <article className="rounded-2xl border bg-card p-6">
          <p className="text-sm text-accent">Oct – Dec 2025 · Ten weeks</p>
          <h3 className="my-3 text-xl font-bold">Data Engineering Virtual Internship</h3>
          <p className="mb-5 leading-7 text-foreground/75">I practised SQL in Athena and Redshift, studied ETL pipelines and worked with Amazon S3, Lambda and IAM.</p>
          <a className="inline-flex items-center gap-1 text-sm font-semibold hover:text-accent" href="https://www.credly.com/badges/afbd64f4-ab94-4dae-b79f-bae64a763ce4">View AWS Academy badge <ArrowUpRight size={16} /></a>
        </article>
      </div>
      <h3 className="mb-4 text-xl font-semibold">Eight digital badges on Credly</h3>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {badges.map(([issuer, name, date, id]) => (
          <li key={id} className="border-t">
            <a href={"https://www.credly.com/badges/" + id} className="group flex h-full items-center justify-between gap-4 py-5">
              <span><span className="mb-1 block text-sm text-foreground/65">{issuer} · {date}</span>
                <span className="font-semibold group-hover:text-accent">{name}</span>
              </span>
              <ArrowUpRight className="shrink-0 text-accent" size={17} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
