import {useState} from  "react";
function TodoList(){
    let[todos,setTodos]=useState([]);
    let[newTask,setNewTask]=useState("");
    let update=()=>{
        setTodos([...todos,newTask]);
        setNewTask("");
    }
    let update1=(event)=>{
        setNewTask(event.target.value);
    }
    
    return(
        <>
        <input placeholder="enter something" value={newTask} onChange={update1}></input>
        <button onClick={update}>Click me!</button>
        <hr></hr>
        <h3>Tasks</h3>
        <ul>
            {
                todos.map((todo)=>(

                <li>{todo}</li>

                ))
            }
        </ul>

        </>
    );
}
export default TodoList;