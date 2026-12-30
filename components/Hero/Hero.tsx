import { motion } from "framer-motion";
import { DotGrid } from "../DotGrid/DotGrid";
import { Magnetic } from "@/utils/Magnetic";
import styles from "./Hero.module.scss";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const titleWords = ["Hey,", "I'm", "Sola"];

export const Hero = () => {
  return (
    <section className={`section-wrapper ${styles.hero}`}>
      <motion.div
        className={styles.copyWrapper}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={rise} className={styles.eyebrow}>
          <span className={styles.pulse} />
          Open to remote roles
        </motion.p>

        <h1 className={styles.title}>
          {titleWords.map((word, i) => (
            <span key={word} className={styles.wordMask}>
              <motion.span variants={rise} className={styles.word}>
                {word}
                {i === titleWords.length - 1 && (
                  <span className={styles.stop}>.</span>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className={styles.subTitleMask}>
          <motion.h2 variants={rise} className={styles.subTitle}>
            I&apos;m a <span>Senior Software Engineer</span>
          </motion.h2>
        </div>

        <motion.p variants={rise} className={styles.aboutCopy}>
          I build production web and mobile products end to end, from the first
          conversation with a stakeholder through to the thing running in
          production. Lately that has meant AI agent systems that run
          engineering workflows on their own.
        </motion.p>

        <motion.div variants={rise} className={styles.actions}>
          <Magnetic>
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView()
              }
              className={styles.standardButton}
            >
              See the work
            </button>
          </Magnetic>
          <Magnetic strength={10}>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView()
              }
              className={styles.ghostButton}
            >
              Get in touch
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>
      <DotGrid />
    </section>
  );
};
