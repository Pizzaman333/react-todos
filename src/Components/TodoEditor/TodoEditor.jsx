import { Component } from "react";
import styles from "./TodoEditor.module.scss";

class TodoEditor extends Component {
  state = {
    textValue: "",
  };

  handleChange = (e) => {
    this.setState({ textValue: e.target.value });
  };

  onSubmit = (e) => {
    e.preventDefault();
    const text = this.state.textValue;

    if (text.trim() === "") return;

    this.props.onSubmit(text);
    this.setState({ textValue: "" });
  };

  render() {
    return (
      <form onSubmit={this.onSubmit} className={styles.form}>
        <input
          type="text"
          value={this.state.textValue}
          onChange={this.handleChange}
        />
        <button>Add a new task</button>
      </form>
    );
  }
}

export default TodoEditor;
