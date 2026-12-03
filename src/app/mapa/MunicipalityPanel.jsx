'use client';

import Banner from '@/shared/components/Banner';
import BudgetPanel from '@/features/budget/components/BudgetPanel';
import CulturePanel from '@/features/culture/components/CulturePanel';
import DishList from '@/features/culture/components/DishList';
import WeatherPanel from '@/features/culture/components/WeatherPanel';
import PlacePanel from '@/features/places/components/PlacePanel';
import PlaceReviews from '@/features/reviews/components/PlaceReviews';

/** Une la ficha de places con culture, reviews y budget (PLAN D-13). */
const EXTRAS = {
  food: (municipality) => <DishList municipality={municipality} />,
  culture: (municipality) => (
    <>
      <Banner group="culture" />
      <CulturePanel municipality={municipality} />
    </>
  ),
  weather: (municipality) => (
    <>
      <Banner group="weather" />
      <WeatherPanel municipality={municipality} />
    </>
  ),
  budget: (municipality) => (
    <>
      <Banner group="budget" />
      <BudgetPanel key={municipality.id} municipality={municipality} />
    </>
  ),
};

// Opiniones de hoteles y sitios (RF-11).
const reviewsFor = (place) =>
  ['lodging', 'attraction'].includes(place.place_type) ? (
    <PlaceReviews key={place.id} place={place} />
  ) : null;

export default function MunicipalityPanel() {
  return <PlacePanel extras={EXTRAS} detailExtra={reviewsFor} />;
}
