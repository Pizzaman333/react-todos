import todoList from "../../data/todo.json";
import styles from "./TodoList.module.scss";

export const TodoList = () => {
  return (
    <ul>
      {todoList.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
