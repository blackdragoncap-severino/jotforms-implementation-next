
import { NextRequest, NextResponse } from 'next/server';
import { Logger } from '../../../../../src/server/logging/logger';
import { env } from '../../../../../src/server/config/env';
import { retry } from '../../../../../src/server/utils/retry';
import { CircuitBreaker } from '../../../../../src/server/utils/circuitBreaker';
import { withTimeout } from '../../../../../src/server/http/timeout';

import { createRecipientView } from '../../../../../src/server/docusign/recipientView';

const cb = new CircuitBreaker(3, 5000);

export async function POST(req: NextRequest){
  const logger = new Logger((env.LOG_LEVEL as any) ?? 'info');
  try{
    const body = await req.json().catch(()=>({}));
    if(!body?.envelopeId) return new NextResponse('Missing envelopeId', { status:400 });
    if(!body?.signer?.email) return new NextResponse('Missing signer.email', { status:400 });

    const result = await retry(()=>cb.exec(()=>withTimeout(createRecipientView(), 10000)), 3, 400, logger);
    logger.info('DocuSign: recipient view created', result);
    return NextResponse.json(result);
  }catch(err:any){
    logger.error('DocuSign recipient view route failed', { error: err?.message });
    return new NextResponse(err?.message ?? 'DocuSign recipient view failed', { status: 500 });
  }
}
