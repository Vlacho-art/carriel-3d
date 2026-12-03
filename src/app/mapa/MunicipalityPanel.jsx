'use client';

import CulturePanel from '@/features/culture/components/CulturePanel';
import DishList from '@/features/culture/components/DishList';
import WeatherPanel from '@/features/culture/components/WeatherPanel';
import PlacePanel from '@/features/places/components/PlacePanel';

/** Une la ficha de places con las pestañas de culture (PLAN D-13). */
const EXTRAS = {
  food: (municipality) => <DishList municipality={municipality} />,
  culture: (municipality) => <CulturePanel municipality={municipality} />,
  weather: (municipality) => <WeatherPanel municipality={municipality} />,
};

export default function MunicipalityPanel() {
  return <PlacePanel extras={EXTRAS} />;
}
