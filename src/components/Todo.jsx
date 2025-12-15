import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";  
import { deleteTodo } from "../features/todo/todoSlice";

export default function Todo() {
  const todos = useSelector((state) => state.todos);
console.log(todos);
const dispatch = useDispatch();
const clickHandler = (id) => {
    console.log("Delete clicked for id:", id);
   dispatch(deleteTodo(id));
};
  return (
    <div>
        <AddForm />
      <h1>Todo List App</h1>
      <ul>
        {todos.todos.map((todo) => (
            <li key={todo.id}>  {todo.task} 
            <button onClick={()=>clickHandler(todo.id)}>Delete</button>
            </li>
        ))}
      </ul>
    </div>
  );
}
