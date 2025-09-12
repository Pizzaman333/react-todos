import { Info } from "./Components/Info/Info";
import TodoEditor from "./Components/TodoEditor/TodoEditor";
import { Filter } from "./Components/Filter/Filter";
import { TodoList } from "./Components/TodoList/TodoList";
import { Component } from "react";
import initialTodos from "./data/todo.json";
import { nanoid } from "nanoid";
import styles from "./App.module.scss";

class App extends Component {
  state = {
    todos: initialTodos,
    filter: "",
  };

  addTodo = (text) => {
    const newTodo = {
      id: nanoid(),
      text,
      completed: false,
    };
    this.setState((prevState) => ({
      todos: [...prevState.todos, newTodo],
    }));
  };

  toggleTodo = (todoId) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  };

  handleFilterChange = (filterValue) => {
    this.setState({ filter: filterValue });
  };

  getFilteredTodos = () => {
    const { todos, filter } = this.state;
    return todos.filter((todo) =>
      todo.text.toLowerCase().includes(filter.toLowerCase())
    );
  };

  render() {
    const { todos } = this.state;
    const numberOfDone = todos.filter((todo) => todo.completed).length;
    const filteredTodos = this.getFilteredTodos();

    return (
  <div className={styles.appContainer}>
    <Info totalNumber={todos.length} numberOfDone={numberOfDone} />
    <TodoEditor onSubmit={this.addTodo} />
    <Filter
      filter={this.state.filter}
      onFilterChange={this.handleFilterChange}
    />
    <TodoList todoList={filteredTodos} onToggleTodo={this.toggleTodo} />
  </div>
);
  }
}

export default App;