
export type SignatureFile = { kind:'browser'; file:File } | { kind:'node'; filename:string; buffer:Buffer; mimeType:string };
export type SignerInfo = { name:string; email:string; clientUserId?:string };
export type SigningRequest = { file?:SignatureFile; signer:SignerInfo; subject?:string; message?:string };
