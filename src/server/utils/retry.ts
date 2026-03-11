
export async function retry<T>(fn:()=>Promise<T>, attempts:number, delayMs:number, logger:any):Promise<T>{
  let lastErr;
  for(let i=0;i<attempts;i++){
    try{ return await fn(); }
    catch(e){ lastErr=e; logger.warn(`Retry ${i+1}/${attempts} failed`, e);}    
    await new Promise(r=>setTimeout(r, delayMs * (i+1)));
  }
  throw lastErr;
}
