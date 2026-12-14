export default function ActionTracker({ actions}) {
  const completedActions = actions.filter((action) =>action.completed).length;
  const totalActions = actions.length;
  const progress = totalActions === 0 ? 0 : (completedActions / totalActions) * 100;
  return (
    <div className="progress-tracker">
        <p>
          {completedActions} of {totalActions}
          actions completed
        </p>
        <div className="progress-bar">
          <div className="progress" style={{width: `${progress}%`}}>
          </div>
        </div>
    </div>
  )
}