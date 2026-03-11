
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export class Logger {
  constructor(private level: LogLevel = 'info') {}

  private should(level: LogLevel) {
    const order: LogLevel[] = ['debug','info','warn','error'];
    return order.indexOf(level) >= order.indexOf(this.level);
  }

  debug(msg: string, meta?: any){ if(this.should('debug')) console.debug('[DEBUG]', msg, meta||''); }
  info(msg: string, meta?: any){ if(this.should('info')) console.info('[INFO]', msg, meta||''); }
  warn(msg: string, meta?: any){ if(this.should('warn')) console.warn('[WARN]', msg, meta||''); }
  error(msg: string, meta?: any){ if(this.should('error')) console.error('[ERROR]', msg, meta||''); }
}
