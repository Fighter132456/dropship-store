import { faqEntries } from "@/components/FaqSection";
import type { Tenant } from "@/types/store";
import styles from "./store.module.css";

/** The shared questions and answers, set as plain type: size and weight carry the hierarchy, no icons. */
export async function Store4Faq({ tenant }: { tenant: Tenant }) {
  const { intro, items } = await faqEntries(tenant);
  return (
    <section id="faq" aria-labelledby="faq-heading" className={styles.faq}>
      <h2 id="faq-heading">Pytania</h2>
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
