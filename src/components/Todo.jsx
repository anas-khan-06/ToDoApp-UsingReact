import React, { useState , useEffect} from 'react'

export default function Todo() {
  
const [Todo, setTodo] = useState('')
const [Todos, setTodos] = useState([])   // start with empty array
useEffect(() => {
let todoString =localStorage.getItem("Todos")

  if(todoString){
    let todos = JSON.parse(todoString)
    setTodos(todos)
  }

}, [])


const saveToLS = () => {
  localStorage.setItem("Todos", JSON.stringify(Todos)) // fixed: key must be string
}
    const handleAdd = () =>{
     setTodos([...Todos,{text: Todo}])
     setTodo("")
     saveToLS();
    }
    const handleRemove = (index) =>{
      setTodos(Todos.filter((_,i)=> i !==index) )
      saveToLS();
    }
    const check = () =>{
      setchecks(true)
    }
    const handleChange = (e)=>{
    setTodo(e.target.value)
    }
  return (
 
   <div className=" mx-3 w-128  my-5 rounded-xl p-5 bg-violet-200 min-h-[80vh] ">
      
                      <h1 className='font-extrabold m-auto my-10 p-[10px] text-2xl text-blue-950'>
                        iTASK
                      </h1>
       <div className='flex'>

   <input type="text" placeholder='Enter Your Todo' onChange={handleChange} value={Todo}  className=' border-[1px]  w-64'/>
   <button className='border-1 w-20 bg-blue-700 text-white rounded-b-sm hover:bg-blue-950 cursor-pointer ' onClick={ ()=> handleAdd()}>Add</button>
       </div>
      -------------------------------------------------------------------------
      <h1 className='text-lg'>Your Task Here</h1>
  <div className="flex flex-col p-3 gap-2 space-between "> 
  
    {/* <div className=" p-3 border-1 w-[350px] ml-30 mr-3"  value={setTodos}  ></div> */}
   {
    Todos.map((t,index)=>(
      <div key={index} className=" flex  items-center gap-2 p-2 border rounded bg-white w-[450px] justify-between">
        <input type="checkbox" className='cursor-pointer' onClick={check} />
        <div className='flex-1 break-words'>{t.text}</div>
        <button  className='border-1 w-20 bg-blue-700 text-white rounded-b-sm my-2 hover:bg-blue-950 cursor-pointer' onClick={() => handleRemove(index)}  >Remove</button>
        
      </div>
      
    )

    )
   }
    
  </div>
   </div>

  )
}
