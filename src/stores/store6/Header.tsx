import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import { Rail } from "./Rail";
import styles from "./store6.module.css";

/** In-hero: no bar. A right-aligned row of links; the home page puts the logo into its headline. */
export function Store6Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <div className={styles.wrap}>
        <Rail name={tenant.name} />
      </div>
    </div>
  );
}
