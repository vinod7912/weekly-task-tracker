import { useState ,useEffect, useCallback} from 'react'
import Tasks from './Tasks';

export interface Task {
  id: number;
  title: string;
  createdAt: string; 
  updatedAt: string | null;
}


const WeeklyTasks = () => {
  const [taskList,setTaskList]=useState<Task[]>(()=>{
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored): []
})
const [inputItem,setInput] = useState("")

const handleOnChangeInput = useCallback((e:any)=>{
    e.preventDefault()
    setInput(e.target.value)
},[])
useEffect( () => {
  localStorage.setItem('tasks',JSON.stringify(taskList))
},[taskList])

//add weekly taksk handler
const onAddTask = useCallback((e:any)=>{
  e.preventDefault()
  if(inputItem==="") return;
    console.log('add');
    const newTask = {
        id:taskList.length+1,
        title: inputItem,
        createdAt:new Date().toISOString(),
        updatedAt:null
    }
    setTaskList([...taskList,newTask])
    setInput("")
},[inputItem])

//delete the Tasks
const deleteTaskItem= useCallback((id:number)=>{
 const filteredTask= taskList.filter((eachTask)=> eachTask.id !==id);
 setTaskList(filteredTask)
},[])

//modifies existing tasks handler
const updateTaskItem= useCallback((id:number,updatedTitle:string)=>{
  const updatedList = taskList.map(task=>{
    if(task.id===id){
      return {
        ...task,
        title:updatedTitle,
        updatedAt: new Date().toISOString()
      };
    }
    return task;
  })
  setTaskList(updatedList)
  setInput('')
},[])

  return (
    <>
      <div>
          <form onSubmit={onAddTask} className="max-w-[550px] m-auto flex gap-2">
            <input type="text" id='name' className="border-1 rounded-md w-full p-1" value={inputItem} onChange={handleOnChangeInput}  />
            <button type='submit' className='p-2 bg-green-500 rounded-sm w-44 cursor-pointer'>Add Task</button>
          </form>
      </div>
      <ul >
          {
              taskList.map((eachTask)=>(
                <Tasks 
                  task={eachTask} 
                  deleteTaskItem={deleteTaskItem} 
                  updatedItem={updateTaskItem} 
                  key={eachTask.id}
                />
              ))
          }
      </ul>
    </>
  )
}

export default WeeklyTasks