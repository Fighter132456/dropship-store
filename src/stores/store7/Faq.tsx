import { faqEntries } from "@/components/FaqSection";
import type { Tenant } from "@/types/store";
import styles from "./store7.module.css";

/** The shared questions as native details on the surface colour, each with a drawn chevron that turns when open. */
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
            <span>{item.question}</span>
            <svg className={styles.chev} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
