import styles from "./TodoList.module.scss";

export const TodoList = ({ todoList, onToggleTodo }) => {
  const handleChecked = (todoId) => {
    onToggleTodo(todoId);
  };

  return (
    <ul className={styles.todoList}>
      {todoList.map((todo) => (
        <li key={todo.id} className={todo.completed ? styles.crossedOut : ""} onClick={() => handleChecked(todo.id)}>
          <input
            type="checkbox"
            checked={todo.completed}
          />
          {todo.text}
        </li>
      ))}
    </ul>
  );
};
