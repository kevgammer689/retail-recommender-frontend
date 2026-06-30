import { useEffect, useState } from 'react'
import { api } from '../api/client'

type Status = 'loading' | 'online' | 'offline'

export function BackendStatus() {
  const [status, setStatus] = useState<Status>('loading')
  const [message, setMessage] = useState('Verificando el servicio FastAPI...')

  useEffect(() => {
    api
      .health()
      .then((response) => {
        setStatus(response.status === 'ok' ? 'online' : 'offline')
        setMessage(
          response.status === 'ok'
            ? `${response.service} estÃ¡ aceptando requests.`
            : 'El backend devolviÃ³ un estado de health inesperado.',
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
        <p className="panel-kicker">Estado del backend</p>
        <h3>
          {status === 'loading'
            ? 'Verificando'
            : status === 'online'
              ? 'En línea'
              : 'No disponible'}
        </h3>
        <p>{message}</p>
      </div>
    </aside>
  )
}
