import React, { useEffect, useRef, useState } from 'react'
import todo_icon from '../assets/icons8-date-50.png'
import TodoItems from './TodoItems'

const Todo = () => {



  // we need add the text to the todo list, therefore we need to create a state variable to store our todo list
    const[todoList, setTodoList] = useState(localStorage.getItem("todos")? JSON.parse(localStorage.getItem("todos")): []);

// we need the text that is written in th input field(we use the UseRef)
     const inputRef = useRef()

  const add = ()=>{
    const inputText = inputRef.current.value.trim();

    if(inputText === ''){
      return null;
    }
    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false
    }

    setTodoList((prev)=>[...prev, newTodo]);
    inputRef.current.value = "";
  }

  const deleteTodo = (id)=>{
    setTodoList((prvTodos)=>{
     return prvTodos.filter((todo)=> todo.id !== id)
    })
  }


  const toggle = (id)=>{
    setTodoList((prevTodos)=>{
      return prevTodos.map((todo)=>{
        if(todo.id === id){
          return{...todo, isComplete: !todo.isComplete}
        }
        return todo;
      })
    })
  }

  // To know whether the isComplete data is updated or note, we use useEffect

  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todoList))
    
  }, [todoList])


  return (
    <div className='bg-white place-self-center w-11/12
     flex flex-col p-7 min-h-[550px] rounded-xl'>
        
        {/* --------title------------- */}
        <div className='flex items-center mt-7 gap-2'>
          
          <img className='w-8' src={todo_icon} alt='' />
          <h1 className='text-3xl font-semibold'>To-Do List</h1>
        </div>

        {/* --------input box------------- */}
        <div className='flex items-center my-7 bg-gray-200 rounded-full'>
          <input ref={inputRef} className='bg-transparent border-0 outline-none 
          flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600' type="text" placeholder='Add your text' />
          <button onClick={add}  className='border-none rounded-full
           bg-orange-600 w-32 h-14 text-white text-lg font-medium
           cursor-pointer'>ADD +</button>
        </div>

        {/* --------todo list------------- */}

        <div>
          {todoList.map((item, index)=>{
            return <TodoItems key = {index}  text = {item.text} id={item.id} isComplete = {item.isComplete} deleteTodo={deleteTodo} toggle = {toggle} /> 
          })}
          {/* <TodoItems text="Learn Coding"/>
          <TodoItems text = "Learn Cording from Sulex"/> */}
        </div>

    </div>
  )
}

export default Todo