import { Reveal } from "@/utils/Reveal";
import styles from "./ExperienceItem.module.scss";

export interface Bullet {
  label?: string;
  text: string;
}

interface Props {
  title: string;
  position: string;
  time: string;
  blurb?: string;
  description: Bullet[];
  tech: string[];
}

export const ExperienceItem = ({
  title,
  position,
  time,
  blurb,
  description,
  tech,
}: Props) => {
  return (
    <div className={styles.experience}>
      <div className={styles.heading}>
        <Reveal>
          <span className={styles.title}>{title}</span>
        </Reveal>
        <Reveal>
          <span>{time}</span>
        </Reveal>
      </div>

      <div className={styles.heading}>
        <Reveal>
          <span className={styles.position}>{position}</span>
        </Reveal>
      </div>

      {blurb && (
        <Reveal width="100%">
          <p className={styles.blurb}>{blurb}</p>
        </Reveal>
      )}

      <Reveal>
        <div>
          {description.map((item) => (
            <div
              key={item.text}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "2rem",
              }}
            >
              <div className={styles.bullet} />
              <p className={styles.description}>
                {item.label && (
                  <span className={styles.label}>{item.label}: </span>
                )}
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className={styles.tech}>
          {tech.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
};
