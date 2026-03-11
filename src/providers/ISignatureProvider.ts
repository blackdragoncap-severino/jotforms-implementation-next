
import { SigningRequest } from '../shared/types';
import type React from 'react';

export interface SignatureProviderProps { request:SigningRequest; logger:any }
export interface ISignatureProvider {
  getSignatureComponent(props:SignatureProviderProps):Promise<React.ReactElement>;
}
