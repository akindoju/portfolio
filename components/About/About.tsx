import { MyLinks } from "@/components/MyLinks/MyLinks";
import { Reveal } from "@/utils/Reveal";
import { SectionHeader } from "@/utils/SectionHeader";
import styles from "./About.module.scss";
import { Skills } from "../Skills/Skills";

export const About = () => {
  return (
    <section id="about" className="section-wrapper">
      <SectionHeader title="About" dir="l" />
      <div className={styles.about}>
        <div>
          <Reveal>
            <p className={`${styles.aboutText}`}>
              Hey there! I&apos;m Olusola Akindoju, a senior software engineer
              based in Abuja, Nigeria. Five years in, I&apos;ve built
              production web and mobile products for businesses in
              construction, healthcare, tax, insurance and sports. I work
              across the stack: React, TypeScript and Next.js on the front,
              Node.js, NestJS and PostgreSQL behind it, running on AWS.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              Most of what I do is end to end. I gather requirements directly
              with stakeholders, architect and build the thing, then test it
              against written plans before handing it over. I&apos;ve replaced
              a construction company&apos;s entire manual scheduling operation,
              taken a tax practice from first enquiry through to signed
              engagements across three service lines, and helped take a
              consumer app to a 4.9 rating on both app stores.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              Right now my focus is agentic systems: multi-stage engineering
              workflows that run unattended, and the engineering that makes
              them dependable enough to do it. Cost control, failure recovery,
              and keeping model output traceable to its source.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              Outside of work I read, follow football closely (Manchester
              United, and a Fantasy Premier League habit I take too seriously),
              and get to tech conferences when I can.
            </p>
          </Reveal>
          <Reveal>
            <div className={styles.links}>
              <MyLinks />
            </div>
          </Reveal>
        </div>
        <Skills />
      </div>
    </section>
  );
};
