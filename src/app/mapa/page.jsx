import MapPage from '@/features/map3d/pages/MapPage';
import SearchToolbar from '@/features/search/components/SearchToolbar';
import ErrorBoundary from '@/shared/components/ErrorBoundary';
import { MapStateProvider } from '@/shared/contexts/MapStateContext';

import MunicipalityPanel from './MunicipalityPanel';

export const metadata = { title: 'Mapa 3D · Carriel 3D' };

/** Aquí se componen las features que comparten el estado del mapa (PLAN D-13). */
export default function MapRoute() {
  return (
    <MapStateProvider>
      <MapPage
        toolbar={
          <ErrorBoundary name="el buscador">
            <SearchToolbar />
          </ErrorBoundary>
        }
        panel={
          <ErrorBoundary name="la ficha">
            <MunicipalityPanel />
          </ErrorBoundary>
        }
      />
    </MapStateProvider>
  );
}
