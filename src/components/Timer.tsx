import { useEffect, useState } from 'react'
import { TimeUpModal } from './TimeUpModal'

export function Timer() {
  const [inputSeconds, setInputSeconds] = useState(30)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [running, setRunning] = useState(false)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (!running || secondsLeft <= 0) return

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1)
    }, 1000)

    return () => clearInterval(id)
  }, [running, secondsLeft])

  useEffect(() => {
    if (secondsLeft === 0 && running) {
      setRunning(false)
      setShowModal(true)
    }
  }, [secondsLeft, running])

  const start = () => {
    const safe = Number.isFinite(inputSeconds) ? Math.max(0, Math.floor(inputSeconds)) : 0
    setSecondsLeft(safe)
    setShowModal(false)
    setRunning(safe > 0)
  }

  const stop = () => setRunning(false)

  const reset = () => {
    const safe = Number.isFinite(inputSeconds) ? Math.max(0, Math.floor(inputSeconds)) : 0
    setRunning(false)
    setSecondsLeft(safe)
    setShowModal(false)
  }

  const format = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `00:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  return (
    <>
      <div className="timerBox">
        <h1>Timer</h1>

        <input
          type="number"
          value={inputSeconds}
          min={0}
          onChange={(e) => setInputSeconds(Number(e.target.value))}
        />

        <div className="time">{format(secondsLeft)}</div>

        <div className="buttons">
          <button onClick={start} disabled={running}>
            Start
          </button>
          <button onClick={stop} disabled={!running}>
            Stop
          </button>
          <button onClick={reset}>Reset</button>
        </div>
      </div>

      <TimeUpModal open={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}

