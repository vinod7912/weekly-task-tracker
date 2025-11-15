import { useState } from 'react'
import { Task } from './WeeklyTasks'

type PropsType={
    task: Task,
    deleteTaskItem:(id:number)=>void;
    updatedItem: (id:number,updatedTitle:string)=>void;
}

const Tasks = (props:PropsType) => {
    const {task,deleteTaskItem,updatedItem}=props
    const [isEditing, setIsEditing] = useState(false);
    const [editedTask, setEditedTask] = useState(task.title);
    
  const onUpdateTask = () => {
    setIsEditing(true);
  };

  const onHandleSaveTask = () => {
    if (editedTask.trim() === "") return;
    updatedItem(task.id, editedTask);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask(task.title);
    setIsEditing(false);
  };
    
    const onHandleDeleteTask=()=>{        
        deleteTaskItem(task.id)
    }

  return (
    <div className='border-1 flex max-w-[550px] m-auto justify-between p-2 mt-1'>
        <p>{task.id}</p>
        {isEditing ? <input type="text" 
        className='border p-1' 
        onChange={(e)=>{setEditedTask(e.target.value)}} 
        value={editedTask}/>:<p>{task.title}</p> }
        
        {/* <p>{task.createdAt}</p> */}
        {task.updatedAt && <p>{task.updatedAt}</p>}
        {
            !isEditing ? ( 
            <>
            <button type='button' className='cursor-pointer' onClick={onUpdateTask}>Edit</button>
            <button type='button' className='cursor-pointer' onClick={onHandleDeleteTask}>Delete</button>
            </>
            ):         (
            <>
            <button type='button' className='cursor-pointer' onClick={onHandleSaveTask}>Save</button>
            <button type='button' className='cursor-pointer' onClick={handleCancel}>Cancel</button>
            </>
            )

        }
    </div>
  )
}

export default Tasks