'use client';

import BudgetPanel from '@/features/budget/components/BudgetPanel';
import CulturePanel from '@/features/culture/components/CulturePanel';
import DishList from '@/features/culture/components/DishList';
import WeatherPanel from '@/features/culture/components/WeatherPanel';
import PlacePanel from '@/features/places/components/PlacePanel';
import PlaceReviews from '@/features/reviews/components/PlaceReviews';

/** Une la ficha de places con culture, reviews y budget (PLAN D-13). */
const EXTRAS = {
  food: (municipality) => <DishList municipality={municipality} />,
  culture: (municipality) => <CulturePanel municipality={municipality} />,
  weather: (municipality) => <WeatherPanel municipality={municipality} />,
  budget: (municipality) => <BudgetPanel key={municipality.id} municipality={municipality} />,
};

// Las reseñas son de hospedajes (RF-11).
const reviewsFor = (place) =>
  place.place_type === 'lodging' ? <PlaceReviews key={place.id} placeId={place.id} /> : null;

export default function MunicipalityPanel() {
  return <PlacePanel extras={EXTRAS} detailExtra={reviewsFor} />;
}
