import { faqEntries } from "@/components/FaqSection";
import type { Tenant } from "@/types/store";
import styles from "./store11.module.css";

/** The shared questions: native details with a drawn plus that turns into a cross when open. */
export async function Store11Faq({ tenant }: { tenant: Tenant }) {
  const { items } = await faqEntries(tenant);
  const intro = "Krótkie odpowiedzi o pobieraniu plików, odstąpieniu od umowy i kontakcie. Pełne informacje prawne znajdziesz w linkowanych dokumentach.";
  if (items.length === 0) return null;
  return (
    <section id="pytania" aria-labelledby="pytania-h" className={styles.faq}>
      <h2 id="pytania-h">Pytania</h2>
      {intro ? <p className={styles.faqIntro}>{intro}</p> : null}
      <div>
        {items.map((item) => (
          <details key={item.id}>
            <summary>
              {item.question}
              <svg className={styles.plus} width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 10h14" />
                <path d="M10 3v14" />
              </svg>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
