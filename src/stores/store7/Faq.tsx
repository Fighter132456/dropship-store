import { faqEntries } from "@/components/FaqSection";
import type { Tenant } from "@/types/store";
import styles from "./store7.module.css";

/** The shared questions on the dark page: native details, a drawn plus that turns into a minus when open. */
export async function Store7Faq({ tenant }: { tenant: Tenant }) {
  const { intro, items } = await faqEntries(tenant);
  if (items.length === 0) return null;
  return (
    <section id="pytania" aria-labelledby="pytania-h" className={styles.faq}>
      <h2 id="pytania-h">Pytania</h2>
      {intro ? <p className={styles.faqIntro}>{intro}</p> : null}
      {items.map((item) => (
        <details key={item.id}>
          <summary>
            {item.question}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 10h14" />
              <path className={styles.vbar} d="M10 3v14" />
            </svg>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
