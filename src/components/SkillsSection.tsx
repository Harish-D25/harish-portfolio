import CredentialsSection from "./CredentialsSection";

const skills = [
  ["Data analysis", "Python, pandas, NumPy, SQL, PostgreSQL and Excel (PivotTables and VLOOKUP)"],
  ["Reporting", "Tableau, Power BI, Google Sheets and Excel"],
  ["Machine learning", "scikit-learn, PyTorch, reinforcement learning, ONNX Runtime and FastAPI"],
  ["Cloud and development", "Amazon S3, Athena, Redshift, AWS Lambda, IAM, Git and GitHub"],
];

export default function SkillsSection() {
  return (
    <>
      <section id="skills" aria-labelledby="skills-heading" className="section border-t">
        <h2 id="skills-heading" className="section-heading">Tools I use</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(([label, tools]) => (
            <div key={label} className="border-l-2 border-accent/60 pl-5">
              <h3 className="mb-3 text-lg font-bold">{label}</h3>
              <p className="leading-7 text-foreground/75">{tools}</p>
            </div>
          ))}
        </div>
      </section>
      <CredentialsSection />
    </>
  );
}
