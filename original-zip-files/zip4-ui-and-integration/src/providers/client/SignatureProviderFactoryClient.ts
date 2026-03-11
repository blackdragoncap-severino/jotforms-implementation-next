
import { ClientLogger } from '../../client/logging/ClientLogger';
import type { SigningRequest } from '../../shared/types';
import { renderDocuSignComponent } from './DocuSignProviderClient';
import { renderJotformComponent } from './JotformProviderClient';

export type ProviderName = 'docusign' | 'jotform';

export async function getClientLogger(){
  const res = await fetch('/api/config');
  const json = await res.json();
  const level = (json.publicLogLevel ?? 'info') as any;
  return new ClientLogger(level);
}

export async function renderSigningComponent(request: SigningRequest){
  const res = await fetch('/api/config');
  const { provider, publicLogLevel } = await res.json();
  const logger = new ClientLogger(publicLogLevel ?? 'info');

  switch(provider as ProviderName){
    case 'docusign':
      logger.info('Factory: Using DocuSign provider');
      return renderDocuSignComponent(request, logger);
    case 'jotform':
      logger.info('Factory: Using Jotform provider');
      return renderJotformComponent(request, logger);
    default:
      logger.error('Factory: Unknown provider', { provider });
      throw new Error(`Unknown provider: ${provider}`);
  }
}
