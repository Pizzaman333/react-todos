import styles from "./Info.module.scss"; 

export const Info = () => {
  return (
    <div className={styles.info}>
      <h2>Todo List</h2>
      <p>Number of tasks: </p>
      <p>Done:</p>
    </div>
  );
};
