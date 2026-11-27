'use client'

import { useState } from 'react'

type Message = { role: 'user' | 'assistant'; content: string; time: string }

const initialMessages: Message[] = [
  { role: 'user', content: '¿Cómo puedo organizar mejor mis ideas para un nuevo proyecto?', time: '10:42' },
  { role: 'assistant', content: 'Una buena forma de empezar es sacar todas tus ideas de la cabeza y ponerlas en un lugar visible. Después, puedes agruparlas por temas y elegir las que tengan más impacto.', time: '10:42' },
  { role: 'user', content: 'Me gusta. ¿Y cómo decido cuál priorizar?', time: '10:43' },
  { role: 'assistant', content: 'Prueba a valorar cada idea según dos criterios: cuánto te entusiasma y cuánto valor aporta. Las que destacan en ambos suelen ser un buen punto de partida. No hace falta tener el plan perfecto; basta con dar el primer paso.', time: '10:43' },
]

const models = ['Qwen 3.8 27B', 'GPT-OSS 120B', 'GPT-OSS 20B']

function SparkIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M12 2.8 14.5 9.5 21.2 12l-6.7 2.5L12 21.2l-2.5-6.7L2.8 12l6.7-2.5L12 2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="m19 2 .7 2.3L22 5l-2.3.7L19 8l-.7-2.3L16 5l2.3-.7L19 2Z" fill="currentColor"/></svg>
}

function UsagePanel() {
  return <aside className="usage-panel" aria-label="Estadísticas de uso">
    <div className="usage-heading"><span className="eyebrow">ESTA SESIÓN</span><h2>Uso de tokens</h2></div>
    <div className="token-cards">
      <div className="token-card"><span className="token-label"><i className="token-dot prompt-dot"/>Prompt</span><strong>1,284</strong><span className="token-unit">tokens</span></div>
      <div className="token-card"><span className="token-label"><i className="token-dot completion-dot"/>Respuesta</span><strong>846</strong><span className="token-unit">tokens</span></div>
      <div className="token-card total-card"><span className="token-label">Total</span><strong>2,130</strong><span className="token-unit">tokens</span></div>
    </div>
    <div className="response-card"><span className="eyebrow">RENDIMIENTO</span><h3>Última respuesta</h3><div className="response-model"><span className="model-spark"><SparkIcon /></span><span><strong>Qwen 3.8 27B</strong><small>Modelo activo</small></span><span className="online-dot"/></div><div className="response-metrics"><div><span>Tiempo</span><strong>1.24 s</strong></div><div><span>Velocidad</span><strong>42.8 <small>tok/s</small></strong></div></div></div>
    <div className="usage-footnote"><span className="footnote-mark">i</span> Las estadísticas se reinician al borrar la conversación.</div>
  </aside>
}

export default function Page() {
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [model, setModel] = useState(models[0])
  const [error, setError] = useState('')
  const [thinking, setThinking] = useState(false)

  function sendMessage() {
    const content = draft.trim()
    if (!content || thinking) return
    setMessages((current) => [...current, { role: 'user', content, time: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }) }])
    setDraft('')
    setError('La respuesta de IA no está conectada en esta demostración.')
    setThinking(true)
    window.setTimeout(() => setThinking(false), 1000)
  }

  function clearConversation() {
    setMessages([])
    setError('')
    setThinking(false)
  }

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#inicio" aria-label="Habla con la Máquina, inicio"><span className="brand-mark"><SparkIcon /></span><span>Habla con la <strong>Máquina</strong></span></a>
      <div className="header-actions"><label className="model-select-wrap"><span className="sr-only">Selecciona un modelo</span><select className="model-select" value={model} onChange={(event) => setModel(event.target.value)}>{models.map((item) => <option key={item}>{item}</option>)}</select><span className="select-chevron">⌄</span></label><button className="clear-button" onClick={clearConversation} type="button"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3.5 5.5h13m-11.5 0 .8 10.2h7.4L14 5.5M8 5.5V3.8h4v1.7m-2 3v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Borrar conversación</span></button></div>
    </header>
    <div className="workspace">
      <section className="chat-column" aria-label="Conversación">
        <div className="chat-title-row"><div><span className="eyebrow">UN ESPACIO PARA PENSAR EN VOZ ALTA</span><h1>Tu conversación</h1></div><div className="session-badge"><i/> Sesión activa</div></div>
        <div className="mobile-stats" aria-label="Uso de tokens"><div><span>Prompt</span><strong>1,284</strong></div><span className="stats-divider"/><div><span>Respuesta</span><strong>846</strong></div><span className="stats-divider"/><div><span>Total</span><strong>2,130</strong></div></div>
        <div className="messages" aria-live="polite">
          {messages.length === 0 ? <div className="empty-state"><span className="empty-icon"><SparkIcon /></span><h2>Una conversación nueva</h2><p>Escribe lo que tienes en mente. Aquí empieza todo.</p></div> : messages.map((message, index) => <article className={`message-row ${message.role === 'user' ? 'user-row' : 'assistant-row'}`} key={`${index}-${message.time}`}><div className="avatar" aria-hidden="true">{message.role === 'user' ? 'TÚ' : <SparkIcon />}</div><div className="message-content"><div className="message-meta"><strong>{message.role === 'user' ? 'Tú' : 'Máquina'}</strong><time>{message.time}</time></div><div className={`message-bubble ${message.role === 'user' ? 'user-bubble' : 'assistant-bubble'}`}>{message.content}</div>{message.role === 'assistant' && index === messages.length - 1 && <div className="message-detail">Qwen 3.8 27B <span>·</span> 1.24 s <span>·</span> 42.8 tok/s</div>}</div></article>)}
          {thinking && <div className="thinking-row"><div className="avatar assistant-avatar"><SparkIcon /></div><div className="thinking-bubble"><span>pensando</span><i/><i/><i/></div></div>}
        </div>
        <div className="composer-area">{error && <div className="error-banner" role="status"><span className="error-symbol">!</span><span>{error}</span><button type="button" aria-label="Cerrar aviso" onClick={() => setError('')}>×</button></div>}<div className="composer"><textarea aria-label="Escribe tu mensaje" placeholder="Escribe un mensaje…" value={draft} rows={1} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); sendMessage() } }} /><button className="send-button" type="button" aria-label="Enviar mensaje" onClick={sendMessage} disabled={!draft.trim() || thinking}><svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M10 15.8V4.2m0 0L5.5 8.7M10 4.2l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></button></div><div className="composer-hint"><span>Enter para enviar <b>·</b> Shift + Enter para salto de línea</span><span>Solo una demo, sin conexión a IA</span></div></div>
      </section>
      <UsagePanel />
    </div>
    <footer className="site-footer"><span>Hecho para pensar mejor.</span><span>Habla con la Máquina <b>·</b> 2025</span></footer>
  </main>
}
