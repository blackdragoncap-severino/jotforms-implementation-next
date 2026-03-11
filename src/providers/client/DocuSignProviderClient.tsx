
'use client';
import React from 'react';
import type { SigningRequest } from '../../shared/types';
import { retry } from '../../client/utils/retry';
import { ClientLogger } from '../../client/logging/ClientLogger';

export async function renderDocuSignComponent(request: SigningRequest, logger: ClientLogger){
  // 1) Create envelope
  const { envelopeId } = await retry(async ()=>{
    const res = await fetch('/api/docusign/envelopes', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ signer: request.signer, subject: request.subject, message: request.message })
    });
    if(!res.ok) throw new Error(await res.text());
    return res.json();
  }, { retries:3, baseDelayMs:300, label:'DocuSign.createEnvelope', logger });

  // 2) Create recipient view
  const { url } = await retry(async ()=>{
    const res = await fetch('/api/docusign/recipient-view', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ envelopeId, signer: request.signer })
    });
    if(!res.ok) throw new Error(await res.text());
    return res.json();
  }, { retries:3, baseDelayMs:300, label:'DocuSign.createRecipientView', logger });

  const Iframe: React.FC = () => (
    <iframe title="DocuSign Embedded Signing" src={url} width="100%" height={900} style={{border:0}} allow="clipboard-write; geolocation; microphone; camera" />
  );
  return <Iframe/>;
}
