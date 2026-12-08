import { faqEntries } from "@/components/FaqSection";
import type { Tenant } from "@/types/store";
import styles from "./store6.module.css";

/** The shared questions as plain type: native details, serif questions, no boxes, icons or numbers. */
export async function Store6Faq({ tenant }: { tenant: Tenant }) {
  const { intro, items } = await faqEntries(tenant);
  if (items.length === 0) return null;
  return (
    <section id="pytania" aria-labelledby="pytania-h" className={styles.faq}>
      <h2 id="pytania-h">Pytania</h2>
      {intro ? <p className={styles.faqIntro}>{intro}</p> : null}
      {items.map((item) => (
        <details key={item.id}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
