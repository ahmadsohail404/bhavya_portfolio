import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ExperienceItem from "@/components/ExperienceItem";
import SkillList from "@/components/SkillList";
import WorkshopList from "@/components/WorkshopList";
import Footer from "@/components/Footer";
import { education, experience, curation, workshops } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pb-20">
        <Hero />

        <Section id="education" title="Education">
          <Card>
            <CardContent className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
              <div>
                <div className="font-medium">{education.school}</div>
                <div className="text-sm text-neutral-600">
                  {education.degree}
                </div>
              </div>
              <div className="text-sm text-neutral-500">{education.period}</div>
            </CardContent>
          </Card>
        </Section>

        <Section id="experience" title="Professional Experience">
          <div className="grid gap-5">
            {experience.map((e) => (
              <ExperienceItem key={e.org} {...e} />
            ))}
          </div>
        </Section>

        <Section id="curation" title="Curatorial & Research Work">
          <div className="grid md:grid-cols-2 gap-5">
            <Card>
              <CardContent className="p-5">
                <div className="font-medium">{curation.exhibitionTitle}</div>
                <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-neutral-800">
                  {curation.exhibitionBullets.map((b, i) => (
                    <li
                      key={i}
                      dangerouslySetInnerHTML={{
                        __html: b.replace(
                          /\*\*(.+?)\*\*/g,
                          "<strong>$1</strong>"
                        ),
                      }}
                    />
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <div className="font-medium">{curation.thesisTitle}</div>
                <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-neutral-800">
                  {curation.thesisBullets.map((b, i) => (
                    <li
                      key={i}
                      dangerouslySetInnerHTML={{
                        __html: b.replace(
                          /\*\*(.+?)\*\*/g,
                          "<strong>$1</strong>"
                        ),
                      }}
                    />
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mt-5">
            {curation.projects.map((p) => (
              <Card key={p.title}>
                <CardContent className="p-5">
                  <div className="font-medium">{p.title}</div>
                  <div className="text-sm text-neutral-700 mt-1">{p.text}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills & Tools">
          <SkillList />
        </Section>

        <Section id="workshops" title="Workshops & Training">
          <WorkshopList items={workshops} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
