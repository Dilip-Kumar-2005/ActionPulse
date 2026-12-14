import './App.css';

import ActionForm from './Components/ActionForm'
import Actionlist from './Components/ActionList'
import ActionTracker from './Components/ActionTracker'
import { useEffect, useState } from 'react'

export default function App() {
  const[actions, setActions] = useState([]);

  useEffect(()=> {
    localStorage.setItem("actions", JSON.stringify(actions));
  });

  const addAction = (action) => {
    setActions([...actions, action])
  }
  const updateAction = (updatedAction, index) =>{
    const newaction = [...actions];
    newaction[index] = updatedAction;
    setActions(newaction);
  }
  const deleteAction = (index) => {
    setActions(actions.filter((_, i) => i != index))
  }

  const clearActions = () => {
    setActions([]);
  }
  return (
    <div>
      <h1><b>ActionPulse</b></h1>
      <p><i>"Track every action, Pulse with progress"</i></p>
      <ActionForm addAction = {addAction}/>
      <Actionlist actions = {actions} updateAction = {updateAction} deleteAction = {deleteAction}/>
      <ActionTracker actions = {actions}/>
      {actions.length>0 && (<button className='clear-btn'
      onClick={clearActions}>clear All Actions</button>)}
    </div>
  )
}
