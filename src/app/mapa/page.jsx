import MapPage from '@/features/map3d/pages/MapPage';
import PlacePanel from '@/features/places/components/PlacePanel';
import SearchToolbar from '@/features/search/components/SearchToolbar';
import { MapStateProvider } from '@/shared/contexts/MapStateContext';

export const metadata = { title: 'Mapa 3D · Carriel 3D' };

/** Aquí se componen las features que comparten el estado del mapa (PLAN D-13). */
export default function MapRoute() {
  return (
    <MapStateProvider>
      <MapPage toolbar={<SearchToolbar />} panel={<PlacePanel />} />
    </MapStateProvider>
  );
}
