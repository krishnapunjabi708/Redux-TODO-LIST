import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
    const [task, setTask] = useState("");
    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        console.log("Form Submitted", task);
        dispatch(addTodo(task));
        setTask("");
        }
    return (<>  
   <form onSubmit={submitHandler}>
    <input type="text" onChange={(e)=>setTask(e.target.value)}></input>
    <button type="submit">Add Task</button>
   </form>
    </>)
}