
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export class ClientLogger {
  constructor(public level: LogLevel = 'info') {}
  private should(incoming: LogLevel) {
    const order: LogLevel[] = ['debug','info','warn','error'];
    return order.indexOf(incoming) >= order.indexOf(this.level);
  }
  debug(msg: string, meta?: unknown) { if (this.should('debug')) console.debug('[DEBUG]', msg, meta ?? ''); }
  info(msg: string, meta?: unknown)  { if (this.should('info'))  console.info('[INFO]', msg, meta ?? ''); }
  warn(msg: string, meta?: unknown)  { if (this.should('warn'))  console.warn('[WARN]', msg, meta ?? ''); }
  error(msg: string, meta?: unknown) { if (this.should('error')) console.error('[ERROR]', msg, meta ?? ''); }
}
