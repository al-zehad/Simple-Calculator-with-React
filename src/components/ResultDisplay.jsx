import styles from './ResultDisplay.module.css';

const ResultDisplay = () => {
  return (
    <input
      type="text"
      name="resultDisplay"
      id="resultDisplay"
      className={styles.resultDisplay}
    />
  );
};

export default ResultDisplay;
