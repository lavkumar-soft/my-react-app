import { useEffect, useState } from 'react';
import './Todo.css'
const Todo = () => {
  const [todo, setTodo] = useState<string>();
  const [todoList, setTodoList] = useState<string[] | undefined>([]);
  const [editeTodoKey, setEditeTodoKey] = useState();
  const [editTodo,setEditTodo]=useState<string>();
  const [todoListShow,setTodoListShow]=useState<string[] | undefined>([])


  useEffect(()=>{
  setTodoListShow(todoList)
  },[todoList]);
  
  const AddTodo = () => {
    if(todo?.trim()=="") return;
    setTodoList((todoList) => ([...todoList, todo]))
    setTodo("");
  }
  console.log('todoList :>> ', todoList);
  const deleteTodo = (delTodo: string) => {
    console.log('delTodo :>> ', delTodo);
    setTodoList((todoList) => (todoList?.filter((v) => (v != delTodo))))
  }
  const editTodoF = (todo: number) => {
    console.log('todo :>> ', todo);
    setEditeTodoKey(todo)

  }
  const updateTodo = (key:number) => {
    setTodoList((todoList)=>(todoList?.map((todo,i)=>(i==key)? editTodo: todo)))
    setTodo("");
    setEditTodo("");
    setEditeTodoKey(null);
  }
  const filterTodo= (e)=>{

    console.log('e.target.value :>> ', e.target.value);
    const value=e.target.value;
    console.log('value :>> ', value);
    const search=todoList?.filter((v)=>(v.includes(value)))
    setTodoListShow(search)
  }
  return (
    <div>
      <h5 > TODO APP</h5>
      <div className='AddCountainer'>
        <input type="text" className="inputbox" value={todo} onChange={(e) => setTodo(e.target.value)} />
        <button className='AddButton' onClick={AddTodo}>Add TODO</button>
      </div>
      <br></br>
      <div>
       <span>filter by name</span> 
       <input type='text' onChange={(e)=>filterTodo(e)}/> 

      </div>
      <div>
        list of todo
        <div>
          {
            todoListShow?.map((todo, i) => (
              <div className='TodoData' key={i}>
                {
                  editeTodoKey == i ? (<input type="text" className="inputbox" value={editTodo ? editTodo:todo } onChange={(e) => setEditTodo(e.target.value)} />
                  ) : (<p>{todo}</p>)
                }

               { editeTodoKey == i ? (<span onClick={()=>updateTodo(i)}>update</span>)  :( <span onClick={() => editTodoF(i)}>Edit</span>) }
                <span onClick={() => deleteTodo(todo)}> Delete</span>
              </div>
            ))

          }
        </div>
      </div>
    </div>
  )
}

export default Todo
