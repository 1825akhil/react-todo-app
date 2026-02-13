import { useState, useEffect } from "react";

function Todo(){
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos")
    return savedTodos ? JSON.parse(savedTodos) : []
  })

    function addTodo(){
        if(task === "") return

        const newTodo = {
            id: Date.now(),
            text: task
        }


        setTodos([...todos, newTodo])
        setTask("")
    }
    function handleSubmit(e){
        e.preventDefault()
        addTodo()
    }

    function deleteTodo(id){
            const updatedTodo= todos.filter((todo)=>todo.id !==id)
            setTodos(updatedTodo)
    }

    useEffect(()=>{
        localStorage.setItem("todos", JSON.stringify(todos))
    }, [todos])

    return(
        <div>
            <h1>TODO LIST BY AKHIL</h1>

            <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            value={task} 
            onChange={(e) => setTask(e.target.value)}
            />
            <button type="submit">Add</button>
            </form>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.text}
                        <button onClick={()=>deleteTodo(todo.id)}>Done</button>
                    </li>
                )
                )}
            </ul>
        </div>
    )
}
export default Todo