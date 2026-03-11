
import { NextRequest, NextResponse } from 'next/server';
import { Logger } from '../../../../src/server/logging/logger';
import { env } from '../../../../src/server/config/env';
import { retry } from '../../../../src/server/utils/retry';
import { CircuitBreaker } from '../../../../src/server/utils/circuitBreaker';
import { withTimeout } from '../../../../src/server/http/timeout';

// Server layer modules from ZIP 3 (placeholders to be expanded there)
import { uploadPdf } from '../../../../src/server/jotform/uploadPdf';
import { detectPdfWidget } from '../../../../src/server/jotform/detectWidgets';
import { createJotform } from '../../../../src/server/jotform/createForm';

const cb = new CircuitBreaker(3, 5000);

export async function POST(req: NextRequest){
  const logger = new Logger((env.LOG_LEVEL as any) ?? 'info');
  try{
    const body = await req.json().catch(()=>({}));
    const signer = body?.signer;
    if(!signer?.email) return new NextResponse('Missing signer.email', {status:400});

    // Optionally accept a PDF upload in the future; for now use placeholders from ZIP 3
    const fileRes = await retry(()=>cb.exec(()=>withTimeout(uploadPdf(), 8000)), 3, 300, logger);
    logger.info('Jotform: uploaded PDF', fileRes);

    const widget = await retry(()=>cb.exec(()=>withTimeout(detectPdfWidget(), 5000)), 3, 300, logger);
    logger.info('Jotform: detected widget', { widget });

    const form = await retry(()=>cb.exec(()=>withTimeout(createJotform(), 8000)), 3, 300, logger);
    logger.info('Jotform: form created', form);

    return NextResponse.json({ formId: form.formId, url: form.url });
  }catch(err:any){
    logger.error('Jotform route failed', { error: err?.message });
    return new NextResponse(err?.message ?? 'Jotform failed', { status: 500 });
  }
}
