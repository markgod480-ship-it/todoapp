"use client"
import { useState, useEffect, ChangeEventHandler } from "react"

interface Todo {
  id: number
  content: string
}

interface TodoFormProps {
  addTodo: (todo: string) => void
}

interface TodoListProps {
  todos: Todo[]
}


const TodoList = ({ todos }: TodoListProps) => {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.content}</li>
      ))}
    </ul>
  )
}


const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState("")

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const handleAddTodo = () => {
    if (todo.trim() === "") return
    addTodo(todo)
    setTodo("")
  }

  return (
    <>
      <input type="text" onChange={handleChange} value={todo} />
      <button onClick={handleAddTodo}>Add</button>
    </>
  )
}


const IndexPage = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [isCheck, setIsCheck] = useState(false)


  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        )
        const data = await response.json()

        const formattedTodos: Todo[] = data.map((item: any) => ({
          id: item.id,
          content: item.title,
        }))

        setTodos(formattedTodos)
      } catch (error) {
        console.error("Error fetching todos:", error)
      }
    }

    fetchTodos()
  }, [])

  
  const addTodo = (todo: string) => {
    const newTodo: Todo = {
      id: todos.length + 1,
      content: todo,
    }

    setTodos([newTodo, ...todos])
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App 068</h1>

      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />

      <br />

      <input
        type="checkbox"
        onChange={(e) => setIsCheck(e.target.checked)}
      />

      {isCheck && <div>Checked</div>}
    </div>
  )
}

export default IndexPage