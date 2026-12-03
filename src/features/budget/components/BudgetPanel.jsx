'use client';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';

import { useBudget } from '../hooks/useBudget';
import BudgetBreakdown from './BudgetBreakdown';
import BudgetForm from './BudgetForm';
import LodgingSelect from './LodgingSelect';

/** Pestaña Presupuesto (RF-12). */
export default function BudgetPanel({ municipality }) {
  const { values, errors, setValue, submit, result } = useBudget(municipality.id);
  return (
    <>
      <LodgingSelect
        municipalityId={municipality.id}
        value={values.lodging}
        onChange={(id) => setValue('lodging', id)}
      />
      <BudgetForm values={values} errors={errors} onChange={setValue} onSubmit={submit} />
      <div aria-live="polite">
        {result.status === 'loading' && <LoadingState message="Calculando…" />}
        {result.status === 'error' && (
          <ErrorState message={result.error.message} onRetry={result.retry} />
        )}
        {result.data && <BudgetBreakdown estimate={result.data} />}
      </div>
    </>
  );
}
