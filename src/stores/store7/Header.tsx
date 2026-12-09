import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import { Rail } from "./Rail";
import styles from "./store7.module.css";

/** Rail: a fixed left column on desktop, one wrapping top line on a phone. Never the classic bar. */
export function Store7Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <Rail name={tenant.name} />
    </div>
  );
}
