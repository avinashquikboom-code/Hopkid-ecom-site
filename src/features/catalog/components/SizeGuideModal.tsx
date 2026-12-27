import React from 'react';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import type { StoreSizeGuide } from '../api';

export const SizeGuideContent: React.FC<{ guide: StoreSizeGuide }> = ({ guide }) => {
  const showImage = (guide.displayType === 'IMAGE' || guide.displayType === 'BOTH') && Boolean(guide.imageUrl || guide.mobileImageUrl);
  const showTable = (guide.displayType === 'TABLE' || guide.displayType === 'BOTH') && guide.columns.length > 0 && guide.rows.length > 0;
  const unitLabel = guide.measurementUnit === 'CM' ? 'Centimeters (cm)' : 'Inches';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-ink">{guide.name}</h3>
          {guide.description && <p className="mt-0.5 text-xs text-ink-muted">{guide.description}</p>}
        </div>
        <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-extrabold text-brand-dark">
          Unit: {unitLabel}
        </span>
      </div>

      {showImage && (
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {guide.mobileImageUrl && (
            <img
              src={guide.mobileImageUrl}
              alt={`${guide.name} mobile`}
              loading="lazy"
              className="w-full object-contain sm:hidden"
            />
          )}
          <img
            src={guide.imageUrl || guide.mobileImageUrl || ''}
            alt={guide.name}
            loading="lazy"
            className={`w-full max-h-[60vh] object-contain ${guide.mobileImageUrl ? 'hidden sm:block' : 'block'}`}
          />
        </div>
      )}

      {showTable && (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[420px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#EAF6F2] font-extrabold text-ink">
                <th className="px-4 py-3">Size</th>
                {guide.columns.map((col) => (
                  <th key={col.id} className="px-4 py-3 text-right">
                    {col.columnName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {guide.rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#F8FCFA]">
                  <td className="px-4 py-2.5 font-extrabold text-ink">{row.sizeLabel}</td>
                  {guide.columns.map((col) => (
                    <td key={col.id} className="px-4 py-2.5 text-right tabular-nums text-ink-muted">
                      {row.measurementValues[col.id] ?? row.measurementValues[col.columnName] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {guide.notes && <p className="text-xs italic text-ink-muted">{guide.notes}</p>}

      {guide.instructions && (
        <div className="rounded-xl border border-line bg-surface p-3.5 text-xs text-ink-muted">
          <span className="font-extrabold text-ink">How to Measure: </span>
          {guide.instructions}
        </div>
      )}
    </div>
  );
};

export const SizeGuideModal: React.FC<{
  open: boolean;
  onClose: () => void;
  guide: StoreSizeGuide | null;
  loading?: boolean;
}> = ({ open, onClose, guide, loading }) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Size Guide"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <h2 className="text-lg font-extrabold text-ink">Size Guide</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-muted hover:bg-surface hover:text-ink"
          >
            <HopkidIcon name="close" className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm font-semibold text-ink-muted">Loading size guide…</p>
        ) : guide ? (
          <SizeGuideContent guide={guide} />
        ) : (
          <p className="py-10 text-center text-sm text-ink-muted">
            No size guide is available for this product yet.
          </p>
        )}
      </div>
    </div>
  );
};
