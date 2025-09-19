import React, { useEffect, useState } from 'react'
import Home from './views/Home'
import Upload from './views/Upload'
import Reader from './views/Reader'

export default function App(){
  const [route, setRoute] = useState('home');
  const [selected, setSelected] = useState(null);

  useEffect(()=>{
    const h = (e)=>{ if(e.key === '1') setRoute('home'); if(e.key==='2') setRoute('upload'); }
    window.addEventListener('keydown', h)
    return ()=> window.removeEventListener('keydown', h)
  },[])

  return (
    <div className='app'>
      <header><h1 onClick={()=>setRoute('home')}>WeebFR (MVP)</h1>
        <nav><button onClick={()=>setRoute('home')}>Accueil</button> <button onClick={()=>setRoute('upload')}>Publier</button></nav>
      </header>
      <main>
        {route === 'home' && <Home onOpen={(work, ep)=>{ setSelected({work,ep}); setRoute('reader')}} />}
        {route === 'upload' && <Upload onUploaded={()=>setRoute('home')} />}
        {route === 'reader' && selected && <Reader work={selected.work} ep={selected.ep} onBack={()=>setRoute('home')} />}
      </main>
      <footer>App prototype — local JSON storage</footer>
    </div>
  )
}
