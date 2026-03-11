
import { NextResponse } from 'next/server';
import { env } from '../../../src/server/config/env';

export async function GET(){
  const provider = process.env.PROVIDER || 'jotform';
  const publicLogLevel = process.env.PUBLIC_LOG_LEVEL || env.LOG_LEVEL || 'info';
  return NextResponse.json({ provider, publicLogLevel });
}
