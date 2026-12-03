import HomePage from '@/features/home/pages/HomePage';
import AttributionFooter from '@/shared/components/AttributionFooter';
import Prewarm from '@/shared/components/Prewarm';

export default function Home() {
  return (
    <>
      <Prewarm />
      <HomePage />
      <AttributionFooter />
    </>
  );
}
