import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { catalog } from '@/infrastructure/content/catalog';
import { cityMap } from '@/infrastructure/content/city/map';
import { npcs } from '@/infrastructure/content/city/npcs';
import { ColyseusCityGateway } from '@/infrastructure/network/ColyseusCityGateway';
import { SERVER_PATH } from '@/infrastructure/network/protocol';
import { App } from '@/presentation/App';
import '@/presentation/styles/index.css';

// Raiz de composição do cliente. O servidor atende no mesmo endereço do site, salvo configuração.
const serverUrl = import.meta.env.VITE_SERVER_URL ?? window.location.origin + SERVER_PATH;
const gateway = new ColyseusCityGateway(serverUrl);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App gateway={gateway} catalog={catalog} map={cityMap} npcs={npcs} />
  </StrictMode>,
);
