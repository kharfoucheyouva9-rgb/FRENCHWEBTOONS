import React from 'react'

export default function Reader({ work, ep, onBack }){
  return (
    <div>
      <button onClick={onBack}>← Retour</button>
      <h2>{work.title} — {ep.title}</h2>
      <img className='episode' src={ep.file} alt={ep.title} />
    </div>
  )
}
