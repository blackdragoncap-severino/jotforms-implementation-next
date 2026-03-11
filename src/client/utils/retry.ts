
export async function retry<T>(fn:()=>Promise<T>, options:{retries:number;baseDelayMs:number;label:string;logger:{debug:Function;warn:Function;error:Function}}):Promise<T>{
  const {retries, baseDelayMs, label, logger} = options;
  let attempt = 0; let lastErr:any;
  while(attempt <= retries){
    try{
      logger.debug(`${label}: attempt ${attempt+1} of ${retries+1}`);
      const res = await fn();
      logger.debug(`${label}: success`);
      return res;
    }catch(e:any){
      lastErr = e; logger.warn(`${label}: attempt ${attempt+1} failed`, {error:e?.message});
      if(attempt===retries) break;
      const delay = baseDelayMs * Math.pow(2, attempt);
      logger.debug(`${label}: retrying in ${delay}ms`);
      await new Promise(r=>setTimeout(r, delay));
      attempt++;
    }
  }
  logger.error(`${label}: all attempts failed`, { lastErr });
  throw lastErr;
}
