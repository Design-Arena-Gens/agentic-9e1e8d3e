'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const [tasks, setTasks] = useState<string[]>([])
  const [currentTask, setCurrentTask] = useState('')
  const [color, setColor] = useState('#667eea')

  useEffect(() => {
    const interval = setInterval(() => {
      setColor(`hsl(${Math.random() * 360}, 70%, 60%)`)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const addTask = () => {
    if (currentTask.trim()) {
      setTasks([...tasks, currentTask])
      setCurrentTask('')
    }
  }

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title} style={{ color }}>
          🚀 Application Interactive
        </h1>

        <div className={styles.section}>
          <h2>Compteur</h2>
          <div className={styles.counter}>
            <button onClick={() => setCount(count - 1)} className={styles.btn}>
              -
            </button>
            <span className={styles.count}>{count}</span>
            <button onClick={() => setCount(count + 1)} className={styles.btn}>
              +
            </button>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Éditeur de texte</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Écrivez quelque chose..."
            className={styles.textarea}
            rows={4}
          />
          <p className={styles.info}>
            Caractères: {text.length} | Mots: {text.split(/\s+/).filter(Boolean).length}
          </p>
        </div>

        <div className={styles.section}>
          <h2>Liste de tâches</h2>
          <div className={styles.taskInput}>
            <input
              type="text"
              value={currentTask}
              onChange={(e) => setCurrentTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Nouvelle tâche..."
              className={styles.input}
            />
            <button onClick={addTask} className={styles.addBtn}>
              Ajouter
            </button>
          </div>
          <ul className={styles.taskList}>
            {tasks.map((task, index) => (
              <li key={index} className={styles.task}>
                <span>{task}</span>
                <button
                  onClick={() => removeTask(index)}
                  className={styles.deleteBtn}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <h3>Total clics</h3>
            <p>{Math.abs(count)}</p>
          </div>
          <div className={styles.stat}>
            <h3>Tâches</h3>
            <p>{tasks.length}</p>
          </div>
          <div className={styles.stat}>
            <h3>Caractères</h3>
            <p>{text.length}</p>
          </div>
        </div>
      </div>
    </main>
  )
}
