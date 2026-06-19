import { useEffect, useState } from 'react'
import { api } from '../api/client'

type Status = 'loading' | 'online' | 'offline'

export function BackendStatus() {
  const [status, setStatus] = useState<Status>('loading')
  const [message, setMessage] = useState('Checking the FastAPI service…')

  useEffect(() => {
    api
      .health()
      .then((response) => {
        setStatus(response.status === 'ok' ? 'online' : 'offline')
        setMessage(
          response.status === 'ok'
            ? `${response.service} is accepting requests.`
            : 'The backend returned an unexpected health status.',
        )
      })
      .catch((error: Error) => {
        setStatus('offline')
        setMessage(error.message)
      })
  }, [])

  return (
    <aside className="panel status-panel" aria-live="polite">
      <div className={`status-orb ${status === 'online' ? 'online' : ''}`} />
      <div>
        <p className="panel-kicker">Backend status</p>
        <h3>
          {status === 'loading'
            ? 'Checking'
            : status === 'online'
              ? 'Online'
              : 'Unavailable'}
        </h3>
        <p>{message}</p>
      </div>
    </aside>
  )
}
