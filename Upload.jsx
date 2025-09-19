import React, { useState } from 'react'
import { apiPost, apiUpload } from '../api'

export default function Upload({ onUploaded }){
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [synopsis, setSynopsis] = useState('')
  const [file, setFile] = useState(null)

  async function createWork(e){
    e.preventDefault();
    // create work
    const res = await fetch('/api/works', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title, author, synopsis }) });
    const work = await res.json();
    if(file){
      const fd = new FormData();
      fd.append('image', file);
      fd.append('workId', work.id);
      fd.append('title', 'Episode 1');
      await apiUpload('/api/upload', fd);
    }
    alert('Publié (local) — reviens à l'accueil');
    onUploaded && onUploaded();
  }

  return (
    <div>
      <h2>Publier une œuvre</h2>
      <form onSubmit={createWork}>
        <div><label>Titre<input value={title} onChange={e=>setTitle(e.target.value)} required/></label></div>
        <div><label>Auteur<input value={author} onChange={e=>setAuthor(e.target.value)} required/></label></div>
        <div><label>Synopsis<textarea value={synopsis} onChange={e=>setSynopsis(e.target.value)} /></label></div>
        <div><label>Image (long-strip) <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} /></label></div>
        <button>Publier</button>
      </form>
    </div>
  )
}
