import { expect, it } from 'vitest';
import { buildTimeline, mapStatus } from './mappers';

it('maps server statuses to the ones customers see', () => {
  expect(mapStatus('OUT_FOR_DELIVERY')).toBe('Shipped');
  expect(mapStatus('Pending')).toBe('Processing');
  expect(mapStatus('cancelled')).toBe('Cancelled');
});

it('marks only the steps up to the current one as completed', () => {
  const steps = buildTimeline('Shipped', '2026-12-01T10:00:00Z', '2026-12-02T10:00:00Z');
  expect(steps.map((s) => s.completed)).toEqual([true, true, true, false]);
  expect(steps.find((s) => s.current)?.title).toBe('Shipped');
});
