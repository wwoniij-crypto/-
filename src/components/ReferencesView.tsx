import React from 'react';
import { ExternalLink, ShieldAlert, ArrowLeft } from 'lucide-react';
import {
  MEDICAL_DISCLAIMER,
  MILITARY_VERIFICATION_NOTICE,
  OFFICIAL_REFERENCES,
} from '../data/references';

interface ReferencesViewProps {
  onBack: () => void;
}

export const ReferencesView: React.FC<ReferencesViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-11 px-3 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-medium inline-flex items-center gap-1.5 shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>홈</span>
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">공식 참고자료 및 출처</h1>
          <p className="text-xs sm:text-sm text-khaki-700">
            본 서비스의 모든 의학·간호학 정보는 국가기관 및 전문학회 공식 지침만을 근거로 정리했습니다.
          </p>
        </div>
      </div>

      {/* Reference Cards */}
      <div className="space-y-3">
        {OFFICIAL_REFERENCES.map((ref, idx) => (
          <article
            key={ref.id}
            className="bg-white border border-khaki-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="text-xs text-khaki-700 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-mono font-bold text-olive-800 tabular-nums">0{idx + 1}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-olive-900">{ref.organization}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">발행연도 {ref.year}</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-olive-950">{ref.title}</h2>
              <p className="text-sm text-khaki-700 leading-relaxed">{ref.scope}</p>
              {ref.note && <p className="text-xs text-khaki-600">{ref.note}</p>}
            </div>

            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-4 rounded-xl border border-khaki-200 bg-olive-50 hover:bg-olive-100 text-olive-900 text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>공식 기관 바로가기</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      {/* Verification notice for unit-specific rules */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-alert-amber shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-bold text-amber-950">
            공식 근거자료 확인 필요 항목 안내
          </h2>
          <p className="text-sm text-amber-950/90 leading-relaxed">
            {MILITARY_VERIFICATION_NOTICE}
          </p>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="bg-white border border-khaki-200 rounded-2xl p-5 space-y-2">
        <h2 className="text-sm font-bold text-olive-950">의학적 책임 및 안전 고지</h2>
        <p className="text-sm text-khaki-700 leading-relaxed">{MEDICAL_DISCLAIMER}</p>
      </section>
    </div>
  );
};
