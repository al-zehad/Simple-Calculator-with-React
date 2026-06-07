import styles from "./ButtonsContainer.module.css";

const ButtonsContainer = () => {
  const buttonValues = [
    "c",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className={styles.buttonsContainer}>
      {buttonValues.map((buttonValue) => (
        <button className={styles.buttonValue}>{buttonValue}</button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
