import React, { useEffect, useState } from 'react'
import { apiGet } from '../api'

export default function Home({ onOpen }){
  const [works, setWorks] = useState([])

  useEffect(()=>{ apiGet('/api/works').then(setWorks) },[])

  return (
    <div>
      <h2>Accueil</h2>
      <div>
        {works.length === 0 && <div>Aucune œuvre pour l'instant — va dans Publier pour en ajouter.</div>}
        {works.map(w=> (
          <div key={w.id} className='card'>
            <h3>{w.title} — par {w.author}</h3>
            <p>{w.synopsis}</p>
            <div>
              {w.episodes && w.episodes.map(ep=> (
                <div key={ep.id} style={{marginTop:8}}>
                  <button onClick={()=>onOpen(w, ep)}>Lire : {ep.title}</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
