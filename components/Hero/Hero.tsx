import { Reveal } from "@/utils/Reveal";
import { DotGrid } from "../DotGrid/DotGrid";
import styles from "./Hero.module.scss";

export const Hero = () => {
  return (
    <section className={`section-wrapper ${styles.hero}`}>
      <div className={styles.copyWrapper}>
        <Reveal>
          <h1 className={styles.title}>
            Hey, I&apos;m Sola<span>.</span>
          </h1>
        </Reveal>
        <Reveal>
          <h2 className={styles.subTitle}>
            I&apos;m a <span>Senior Software Engineer</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className={styles.aboutCopy}>
            I build production web and mobile products end to end, from the
            first conversation with a stakeholder through to the thing running
            in production. Lately that has meant AI agent systems that run
            engineering workflows on their own.
          </p>
        </Reveal>
        <Reveal>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView()}
            className={styles.standardButton}
          >
            Contact Me
          </button>
        </Reveal>
      </div>
      <DotGrid />
    </section>
  );
};
