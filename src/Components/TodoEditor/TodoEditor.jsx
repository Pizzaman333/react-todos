import { Component } from "react";

class TodoEditor extends Component {
  state = {
    textValue: "",
  };

  render() {
    return (
      <div>
        <button>Add a new task</button>
      </div>
    );
  }
}

export default TodoEditor;
