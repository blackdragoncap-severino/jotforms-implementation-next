
'use client';
export default function GlobalError({ error, reset }:{ error:Error, reset:()=>void }){
  return (
    <html>
      <body style={{padding:24,fontFamily:'Inter, system-ui, Arial'}}>
        <h1>Something went wrong</h1>
        <pre style={{whiteSpace:'pre-wrap'}}>{error.message}</pre>
        <button onClick={()=>reset()}>Try again</button>
      </body>
    </html>
  );
}
