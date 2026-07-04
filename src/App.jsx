import { useState, useRef, useEffect } from 'react'
// import './App.css'
import "./compo/output.css"
// import Navbar from './compo/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const inputRef = useRef(null);
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let savedTodos = JSON.parse(todoString)
      setTodos(savedTodos)
    }
  }, [])

  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  const handelAdd = () => {
    const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
    setTodos(newTodos);
    saveToLS(newTodos);
    setTodo("");
  }

  const handelChange = (e) => {
    setTodo(e.target.value)
  }

  const handelEdit = (e, id) => {
    let targetTodo = todos.find(item => item.id === id);
    setTodo(targetTodo.todo);
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  }

  const handelDelete = (e, id) => {
    let a = confirm("Are you sure you wanna delete it??")
    if (a) {
      let newTodos = todos.filter(item => item.id !== id)
      setTodos(newTodos)
      saveToLS(newTodos);
    }
  }

  const handelCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveToLS(newTodos);
  }

  const handelNoTodo = (e) => {
    inputRef.current.focus();
  }

  return (

    <div className="bg-gray-800">
      <div className='navbar'>
        <ul className='flex gap-5 bg-black p-3 '>
          <li className='my-auto text-3xl text-pink-700 p-2 font-play hover:bg-violet-500 hover:rounded-2xl'>Todo List</li>
          <li className='text-4xl  text-pink-700 p-2 font-play hover:bg-violet-500 hover:rounded-2xl ml-auto'>A.S</li>
        </ul>

      </div>

      <div className="container mx-auto border-2 border-zinc-800 bg-zinc-900 rounded-4xl my-10 flex flex-col justify-center items-center w-[95%] max-w-3xl overflow-hidden shadow-2xl">

        <div className="box bg-zinc-950 text-pink-700 text-2xl md:text-4xl w-full font-play flex justify-center items-center p-5 border-b border-zinc-800">
          Hey I'm Your TodoList
        </div>

        <div className="bottom w-full flex flex-col justify-center items-center p-3 md:p-5">

          <h2 className='text-lg font-medium font-play mt-2 w-full max-w-2xl px-2 text-emerald-400'>• Add a TODO</h2>

          {/* Input Container: Low-contrast inputs with muted text */}
          <div className='mt-2 font-play text-sm md:text-base bg-zinc-950 p-2 md:p-3 rounded-4xl flex justify-center items-center gap-2 w-full max-w-2xl border border-zinc-800'>

            <input
              type="text"
              ref={inputRef}
              value={todo}
              onChange={handelChange}
              className='bg-transparent flex-1 p-2 md:p-3 outline-none text-emerald-800 font-bold placeholder-zinc-600'
              placeholder='Add your todo...'
            />
            <button onClick={handelAdd} className='hover:cursor-pointer text-pink-700 hover:text-pink-700 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 p-2 md:px-6 rounded-3xl transition-all'>
              ADD
            </button>
          </div>

          <h2 className='text-lg font-medium font-play mt-6 w-full max-w-2xl px-2 text-emerald-400'># Your TODOs</h2>

          <div className="todos overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900 w-full max-w-2xl mt-2 mb-2 p-2 md:p-4 h-96 md:h-140 rounded-3xl bg-zinc-950 border border-zinc-800">

            {todos.length === 0 && (
              <div className='mx-auto flex justify-center text-base md:text-lg items-center p-4 rounded-2xl text-zinc-500 text-center cursor-pointer hover:text-zinc-400 transition-colors' onClick={handelNoTodo}>
                No todos in the list. Click here to start.
              </div>
            )}

            {todos.map(item => {
              return (
                <div key={item.id} className="todo flex flex-col md:flex-row bg-zinc-900 justify-between items-start md:items-center rounded-2xl p-3 border border-zinc-800 mb-3 mt-2 gap-3 transition-all hover:bg-zinc-800/50">

                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <input name={item.id} type="checkbox" className='scale-150 ml-2 cursor-pointer accent-pink-700' onChange={handelCheckbox} checked={item.isCompleted} />

                    <div className="text font-play text-lg md:text-xl tracking-wider break-all">
                      <span className={item.isCompleted ? "line-through text-zinc-600" : "text-pink-700"}>
                        {item.todo}
                      </span>
                    </div>
                  </div>

                  <div className="button flex gap-2 w-full md:w-auto justify-end md:justify-center">
                    <button onClick={(e) => { handelEdit(e, item.id) }} className='flex justify-center gap-1 text-sm md:text-base items-center p-2 rounded-xl text-zinc-400 hover:text-pink-400 hover:bg-zinc-800 transition-all'>
                      <span className="icon-rounded text-lg md:text-xl">edit</span>
                    </button>
                    <button onClick={(e) => { handelDelete(e, item.id) }} className='flex justify-center gap-1 text-sm md:text-base items-center p-2 rounded-xl text-zinc-400 hover:text-red-400 hover:bg-zinc-800 transition-all'>
                      <span className="icon-rounded text-lg md:text-xl">delete</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App