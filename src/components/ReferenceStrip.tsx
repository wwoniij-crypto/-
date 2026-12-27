import React from 'react';
import { ExternalLink } from 'lucide-react';
import { getReferenceById } from '../data/references';

interface ReferenceStripProps {
  sourceIds: string[];
  onOpenAll?: () => void;
}

export const ReferenceStrip: React.FC<ReferenceStripProps> = ({ sourceIds, onOpenAll }) => {
  const refs = sourceIds
    .map((id) => getReferenceById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (refs.length === 0) return null;

  return (
    <div className="border-t border-khaki-200 pt-4 mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="text-sm font-semibold text-olive-900">공식 근거자료 출처</h4>
        {onOpenAll && (
          <button
            type="button"
            onClick={onOpenAll}
            className="text-xs font-medium text-olive-700 hover:text-olive-900 underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[36px] flex items-center"
          >
            전체 참고자료 보기
          </button>
        )}
      </div>
      <ul className="space-y-2">
        {refs.map((ref) => (
          <li
            key={ref.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-khaki-700"
          >
            <div className="min-w-0">
              <span className="font-semibold text-olive-900">{ref.title}</span>
              <span aria-hidden="true" className="mx-1.5 text-khaki-500">·</span>
              <span>{ref.organization}</span>
              <span aria-hidden="true" className="mx-1.5 text-khaki-500">·</span>
              <span className="tabular-nums">{ref.year}</span>
            </div>
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-olive-700 hover:text-olive-950 font-medium underline underline-offset-2 whitespace-nowrap shrink-0"
            >
              <span>원문 링크</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
