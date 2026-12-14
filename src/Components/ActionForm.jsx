import React from 'react'
import { useState } from 'react';

export default function ActionForm({addAction}) {
  const[action, setAction] = useState('');
  const[priority, setPriority] = useState("Medium");
  const[category, setCategory] = useState("General");

  const handlesubmit = (e) => {
    e.preventDefault();
    addAction({text:action, priority, category, completed: false})
    setAction(" ");
    setPriority("Medium")
    setCategory('General')
  }

  return (
    <form onSubmit={handlesubmit} className='action-form'>
        <div id='inp'className='action-btns'>
            <input type='text' placeholder='Enter a Action' value={action} onChange={(e) => setAction(e.target.value)}/>
            <span><button type='submit'>Insert Action</button></span>

            <div id='btns'>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="General">General</option>
                <option value="Personal">Personal</option>
                <option value="Work">Work</option>
            </select>
            </div>
        </div>
    </form>
  )
}