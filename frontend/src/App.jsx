import { useState, useEffect } from 'react'
import './App.css'
import './additional-styles.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')
  const [isMinimal, setIsMinimal] = useState(true)
  const [xp, setXp] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showCompletionMsg, setShowCompletionMsg] = useState(null)

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/tasks')
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTask = async () => {
    if (!taskInput.trim()) return
    
    try {
      const response = await fetch('http://localhost:3000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: taskInput })
      })
      const newTask = await response.json()
      setTasks([...tasks, newTask])
      setTaskInput('')
      
      // Gamification
      if (!isMinimal) {
        setXp(xp + 10)
      }
    } catch (error) {
      console.error('Error adding task:', error)
    }
  }

  const toggleTask = async (id, completed) => {
    try {
      await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed })
      })
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, completed: !completed } : task
      ))
      
      // Gamification
      if (!isMinimal && !completed) {
        setXp(xp + 20)
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 2000)
      }
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: 'DELETE'
      })
      setTasks(tasks.filter(task => task.id !== id))
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  const deleteAllActive = async () => {
    if (!window.confirm('Are you sure you want to delete all active tasks?')) return
    try {
      for (const task of activeTasks) {
        await fetch(`http://localhost:3000/api/tasks/${task.id}`, {
          method: 'DELETE'
        })
      }
      setTasks(tasks.filter(task => task.completed))
    } catch (error) {
      console.error('Error deleting active tasks:', error)
    }
  }

  const deleteAllCompleted = async () => {
    if (!window.confirm('Are you sure you want to delete all completed tasks?')) return
    try {
      for (const task of completedTasksList) {
        await fetch(`http://localhost:3000/api/tasks/${task.id}`, {
          method: 'DELETE'
        })
      }
      setTasks(tasks.filter(task => !task.completed))
    } catch (error) {
      console.error('Error deleting completed tasks:', error)
    }
  }

  const updateProgress = async (id, progress) => {
    try {
      await fetch(`http://localhost:3000/api/tasks/${id}/progress`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress })
      })
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, progress } : task
      ))
      
      // Show completion message at 100%
      if (progress === 100) {
        setShowCompletionMsg(id)
      }
    } catch (error) {
      console.error('Error updating progress:', error)
    }
  }

  const getProgressColor = (progress) => {
    // Smooth gradient from red (0%) to yellow (50%) to green (100%)
    const red = progress < 50 
      ? 255 
      : Math.round(255 - (progress - 50) * 5.1);
    
    const green = progress < 50 
      ? Math.round(progress * 5.1) 
      : 255;
    
    return `rgb(${red}, ${green}, 0)`;
  }

  // Calculate task counts
  const activeTasks = tasks.filter(task => !task.completed)
  const completedTasksList = tasks.filter(task => task.completed)
  const totalTasks = tasks.length
  const completedTasks = completedTasksList.length
  const pendingTasks = totalTasks - completedTasks

  return (
    <div className={isMinimal ? 'app minimal' : 'app gamified'}>
      {showConfetti && <div className="confetti">🎉</div>}
      
      <header>
        <h1>{isMinimal ? 'Tasks' : '🎮 Task Quest'}</h1>
        <button 
          className="theme-toggle"
          onClick={() => setIsMinimal(!isMinimal)}
        >
          {isMinimal ? '🎨 Gamify' : '✨ Minimal'}
        </button>
      </header>

      {!isMinimal && (
        <div className="stats">
          <div className="stat">
            <span className="label">XP:</span>
            <span className="value">{xp}</span>
          </div>
          <div className="stat">
            <span className="label">Tasks Added:</span>
            <span className="value">{totalTasks}</span>
          </div>
          <div className="stat">
            <span className="label">Completed:</span>
            <span className="value">{completedTasks}</span>
          </div>
          <div className="stat">
            <span className="label">To Do:</span>
            <span className="value">{pendingTasks}</span>
          </div>
        </div>
      )}

      <div className="input-section">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder={isMinimal ? 'Add task...' : '⚡ What\'s your next quest?'}
        />
        <button onClick={addTask}>
          {isMinimal ? '+' : '🚀 Add'}
        </button>
      </div>

      {/* Active Tasks */}
      <div className="section-header">
        <h2 className="section-title">{isMinimal ? 'Active Tasks' : '⚡ Active Quests'}</h2>
        {activeTasks.length > 0 && (
          <button className="delete-all-btn" onClick={deleteAllActive}>
            {isMinimal ? 'Delete All' : '🗑️ Clear All'}
          </button>
        )}
      </div>
      <ul className="task-list">
        {activeTasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id, task.completed)}
            />
            <div className="task-content">
              <span>{task.title}</span>
              <div className="progress-container">
                {isMinimal ? (
                  // Manual input for minimal mode
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={task.progress || 0}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0
                      updateProgress(task.id, Math.min(100, Math.max(0, val)))
                    }}
                    className="progress-input"
                  />
                ) : (
                  // Colored slider for gamified mode
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={task.progress || 0}
                    onChange={(e) => updateProgress(task.id, parseInt(e.target.value))}
                    className="progress-slider"
                    style={{
                      background: `linear-gradient(to right, ${getProgressColor(task.progress || 0)} ${task.progress || 0}%, rgba(255,255,255,0.3) ${task.progress || 0}%)`
                    }}
                  />
                )}
                <span className="progress-text">{task.progress || 0}%</span>
              </div>
              {/* Completion Message */}
              {!isMinimal && showCompletionMsg === task.id && task.progress === 100 && (
                <div className="completion-msg">
                  🎉 Congratulations! You've reached 100%!
                  <button 
                    className="mark-done-btn"
                    onClick={() => {
                      toggleTask(task.id, task.completed)
                      setShowCompletionMsg(null)
                    }}
                  >
                    ✓ Mark as Done
                  </button>
                </div>
              )}
            </div>
            <button 
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              {isMinimal ? '×' : '🗑️'}
            </button>
          </li>
        ))}
      </ul>

      {/* Completed Tasks Section */}
      {completedTasksList.length > 0 && (
        <>
          <div className="section-header">
            <h2 className="section-title completed-title">
              {isMinimal ? 'Completed Tasks' : '✅ Completed Quests'}
            </h2>
            <button className="delete-all-btn" onClick={deleteAllCompleted}>
              {isMinimal ? 'Delete All' : '🗑️ Clear All'}
            </button>
          </div>
          <ul className="task-list completed-list">
            {completedTasksList.map(task => (
              <li key={task.id} className="completed">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id, task.completed)}
                />
                <div className="task-content">
                  <span>{task.title}</span>
                </div>
                <button 
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  {isMinimal ? '×' : '🗑️'}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default App
