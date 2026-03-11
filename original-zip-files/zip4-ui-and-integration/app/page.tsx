
'use client';
import React, { useState } from 'react';
import { renderSigningComponent } from '../src/providers/client/SignatureProviderFactoryClient';

export default function Page(){
  const [component, setComponent] = useState<React.ReactElement|null>(null);
  const [error, setError] = useState<string|null>(null);
  const [email, setEmail] = useState('jane@example.com');
  const [name, setName] = useState('Jane Signer');

  const start = async ()=>{
    setError(null); setComponent(null);
    try{
      const comp = await renderSigningComponent({ signer: { email, name } });
      setComponent(comp);
    }catch(e:any){ setError(e?.message ?? 'Unknown error'); }
  };

  return (
    <main style={{ padding:24 }}>
      <h1>Digital Signature — UI & Integration</h1>
      <div style={{ display:'grid', gap:8, maxWidth:420 }}>
        <label>Signer Name<input value={name} onChange={e=>setName(e.target.value)} /></label>
        <label>Signer Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <button onClick={start}>Start Signing</button>
      </div>
      <div style={{ marginTop:24 }}>
        {error && <div style={{color:'red'}}>Error: {error}</div>}
        {component ?? <p>Click "Start Signing" to begin…</p>}
      </div>
    </main>
  );
}
