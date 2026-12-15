import styles from './Hamburger.module.css';

type HamburgerProps = {
    isChecked: boolean,
    ariaExpanded: boolean,
    ariaControls: string,
    onClick: () => void
}


/**
 * Animated hamburger menu button (a styled checkbox).
 */
const Hamburger = ({isChecked,ariaExpanded,ariaControls,onClick}:HamburgerProps) => {
  return (
    <label className={styles.burger} htmlFor="burger">
      <input type="checkbox" aria-label='toggle menu' aria-expanded={ariaExpanded} aria-controls={ariaControls} checked={isChecked} onChange={onClick} id="burger" />
      <span />
      <span />
      <span />
    </label>
  );
}

export default Hamburger;
