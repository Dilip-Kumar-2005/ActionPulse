import React from 'react'

export default function Actionlist({actions, updateAction, deleteAction}) {
    const toggleComplete = (index)=>{
        const updatedAction = {...actions[index], completed: !actions[index].completed};
        updateAction(updatedAction, index);
    }
  return ( 
    <ol className='action-list'>
        {actions.map((action, index)=>(
            <li className='action-items' key={index}>
                <div className='action-details'>
                    <span>{action.text}</span>
                    <small>({action.priority}, {action.category})</small>

                    <div className='action-btns'>
                    <button className='button' onClick={()=>toggleComplete(index)}>
                        {action.completed ? "Undo" : "Complete"}
                    </button>
                    <button onClick={()=>deleteAction(index)}>Delete</button>
                    </div>
                </div>
            </li>
        ))}
    </ol>
  )
}