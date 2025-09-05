import { Info } from "./Components/Info/Info";
import TodoEditor from "./Components/TodoEditor/TodoEditor";
import { Filter } from "./Components/Filter/Filter";
import { TodoList } from "./Components/TodoList/TodoList";

function App() {
  return (
    <div>
      <Info />
      <TodoEditor />
      <Filter />
      <TodoList />
    </div>
  );
}

export default App;
