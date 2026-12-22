import AskWidget from "./Ask/AskWidget";
import CalBlock from "./CalBlock";
import styles from "./FloatingActions.module.css";

/** Buttons fixed in the corner: "Ask Anything" next to "Meet Online". */
export default function FloatingActions() {
  return (
    <div className={styles.wrap}>
      <AskWidget />
      <CalBlock />
    </div>
  );
}
