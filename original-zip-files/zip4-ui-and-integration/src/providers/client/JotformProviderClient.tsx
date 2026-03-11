
'use client';
import React from 'react';
import type { SigningRequest } from '../../shared/types';
import { retry } from '../../client/utils/retry';
import { ClientLogger } from '../../client/logging/ClientLogger';

export async function renderJotformComponent(request: SigningRequest, logger: ClientLogger){
  const { url } = await retry(async ()=>{
    const res = await fetch('/api/jotform/forms', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ signer: request.signer })
    });
    if(!res.ok){ throw new Error(await res.text()); }
    const json = await res.json();
    return { url: json.url as string };
  }, { retries:3, baseDelayMs:300, label:'Jotform.createForm', logger });

  const Iframe: React.FC = () => (
    <iframe title="Jotform Embedded Contract" src={url} width="100%" height={900} style={{border:0}} />
  );
  return <Iframe/>;
}
