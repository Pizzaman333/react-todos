import styles from "./Info.module.scss";

export const Info = ({ totalNumber, numberOfDone }) => {
  return (
    <div className={styles.info}>
      <h2>Todo List</h2>
      <p>Number of tasks: {totalNumber}</p>
      <p>Done: {numberOfDone}</p>
    </div>
  );
};
