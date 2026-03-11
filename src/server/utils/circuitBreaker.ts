
export class CircuitBreaker {
  private failures=0;
  private state:'CLOSED'|'OPEN'|'HALF'='CLOSED';
  private lastFailure=0;

  constructor(private threshold=3, private timeoutMs=5000){}

  async exec<T>(fn:()=>Promise<T>):Promise<T>{
    const now=Date.now();
    if(this.state==='OPEN' && now-this.lastFailure < this.timeoutMs){
      throw new Error('CircuitBreaker OPEN');
    }
    try{
      const r=await fn();
      this.failures=0;
      this.state='CLOSED';
      return r;
    }catch(e){
      this.failures++;
      this.lastFailure=Date.now();
      if(this.failures>=this.threshold) this.state='OPEN';
      throw e;
    }
  }
}
