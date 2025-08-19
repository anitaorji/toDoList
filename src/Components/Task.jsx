import React from 'react'
import { useState } from 'react';
import  '../css/ToDo.css'
import {MdDelete} from 'react-icons/md';


function Task(){
    const [task, setTask] = useState([]);
    const [newTask, setNewTask] = useState("");

    
    function handleInputChange(event){
        setNewTask(event.target.value);
    }
    
    function addTask(){
        if(newTask.trim() !== ""){
            setTask(t=> [ ...t, newTask]);
            setNewTask("")
        }
    }
    function removeTask(index){
        const updatedTasks = task.filter((_, i) => i !== index);
        setTask(updatedTasks);

    }

  return (
    <>
      <div className='to-do-intro'>
        <h2>Welcome Anita!</h2>
        <p>What's the plan for today?</p>
      </div>

      <div className='to-do-header'> 
        <h1>To-Do List</h1>
      </div>

        <div className='to-do-box'>
          <input
            type='text'
            value={newTask}
            onChange={handleInputChange}
            placeholder='Input a plan'/>
          <button onClick={addTask}>ADD</button>
        </div>

        <ol>
            <div className='to-do-list'>
            {task.map((item, index) => (
            <div key={index} className='to-do-item'>
                <span>{item}</span>
                <button onClick={() => removeTask(index)}>
                    <MdDelete/>
                     </button>
            </div>
            ))}
        </div>
        </ol>
    </>
  )

};
export default Task;