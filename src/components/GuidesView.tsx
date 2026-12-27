import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Search,
  Phone,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Stethoscope,
  Ambulance,
  ThermometerSun,
} from 'lucide-react';
import { EMERGENCY_GUIDES, getGuideById } from '../data/emergencyGuides';
import { EmergencyId, HeatSubTab, SeverityLevel } from '../types/app';
import { CPRMetronome } from './CPRMetronome';
import { ReferenceStrip } from './ReferenceStrip';

interface GuidesViewProps {
  selectedGuideId: EmergencyId | null;
  onSelectGuide: (id: EmergencyId | null) => void;
  onOpenHeat: (tab: HeatSubTab) => void;
  onOpenReferences: () => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  selectedGuideId,
  onSelectGuide,
  onOpenHeat,
  onOpenReferences,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | SeverityLevel>('all');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const selectedGuide = selectedGuideId ? getGuideById(selectedGuideId) : undefined;

  const filteredGuides = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EMERGENCY_GUIDES.filter((g) => {
      if (filter !== 'all' && g.severity !== filter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.symptoms.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [search, filter]);

  const toggleStep = (guideId: string, stepNumber: number) => {
    const key = `${guideId}-${stepNumber}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (selectedGuide) {
    const isCritical = selectedGuide.severity === 'critical';
    const isHigh = selectedGuide.severity === 'high';
    const completedCount = selectedGuide.steps.filter(
      (s) => checkedSteps[`${selectedGuide.id}-${s.stepNumber}`]
    ).length;

    return (
      <div className="space-y-6">
        {/* Back header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectGuide(null)}
            className="h-11 px-3.5 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-medium inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>전체 목록</span>
          </button>

          {selectedGuide.call119First && (
            <a
              href="tel:119"
              className="h-11 px-4 rounded-xl bg-alert-red hover:bg-alert-red-dark text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">119 즉시 신고</span>
            </a>
          )}
        </div>

        {/* Guide Hero Header */}
        <section
          className={`rounded-3xl p-5 sm:p-7 border ${
            isCritical
              ? 'bg-alert-red-bg border-red-200'
              : isHigh
              ? 'bg-amber-50 border-amber-200'
              : 'bg-white border-khaki-200'
          }`}
        >
          <p
            className={`text-xs font-bold mb-1.5 ${
              isCritical ? 'text-alert-red' : isHigh ? 'text-alert-amber' : 'text-olive-800'
            }`}
          >
            {selectedGuide.severityLabel}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">{selectedGuide.title}</h1>
          <p className="text-sm sm:text-base text-olive-900 mt-2 leading-relaxed max-w-3xl">
            {selectedGuide.summary}
          </p>

          <div className="mt-4 pt-4 border-t border-black/10 flex items-start gap-2.5 text-sm font-medium text-olive-950">
            <AlertTriangle
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                isCritical ? 'text-alert-red' : isHigh ? 'text-alert-amber' : 'text-olive-800'
              }`}
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong>위험성 안내:</strong> {selectedGuide.dangerWarning}
            </p>
          </div>

          {selectedGuide.hasHeatQuickLink && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => onOpenHeat('emergency')}
                className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold"
              >
                <ThermometerSun className="w-4 h-4" aria-hidden="true" />
                <span>전용 온열질환 응급대응 화면 열기</span>
              </button>
            </div>
          )}
        </section>

        {/* Optional CPR Interactive Pacer */}
        {selectedGuide.hasCprMetronome && <CPRMetronome />}

        {/* Optional Visual Aid */}
        {selectedGuide.imagePath && !imgError[selectedGuide.id] && (
          <div className="bg-white border border-khaki-200 rounded-2xl overflow-hidden max-w-xl">
            <img
              src={selectedGuide.imagePath}
              alt={selectedGuide.imageAlt || selectedGuide.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError((prev) => ({ ...prev, [selectedGuide.id]: true }))}
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>
        )}

        {/* Step-by-Step Numbered Actions (Primary reading priority) */}
        <section className="bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-olive-950">
              현장 초기 응급처치 순서
            </h2>
            <span className="text-xs font-medium text-khaki-700 tabular-nums">
              확인 체크 {completedCount}/{selectedGuide.steps.length}
            </span>
          </div>

          <ol className="space-y-3">
            {selectedGuide.steps.map((step) => {
              const key = `${selectedGuide.id}-${step.stepNumber}`;
              const checked = !!checkedSteps[key];
              return (
                <li key={step.stepNumber}>
                  <button
                    type="button"
                    onClick={() => toggleStep(selectedGuide.id, step.stepNumber)}
                    className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-colors flex items-start gap-4 ${
                      checked
                        ? 'bg-olive-50 border-olive-600'
                        : step.critical
                        ? 'bg-alert-red-bg/50 border-red-200 hover:border-alert-red'
                        : 'bg-white border-khaki-200 hover:border-olive-600'
                    }`}
                    aria-pressed={checked}
                  >
                    <span
                      className={`font-mono text-lg sm:text-xl font-bold w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 tabular-nums ${
                        checked
                          ? 'bg-olive-800 text-white'
                          : step.critical
                          ? 'bg-alert-red text-white'
                          : 'bg-olive-100 text-olive-900'
                      }`}
                    >
                      {checked ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-base sm:text-lg font-bold leading-snug ${
                          checked ? 'text-olive-800 line-through' : 'text-olive-950'
                        }`}
                      >
                        {step.action}
                      </p>
                      <p className="text-sm text-khaki-700 mt-1.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Two-column Secondary Reference Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Symptoms */}
          <section className="bg-white border border-khaki-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-base font-bold text-olive-950 mb-3">
              주요 증상 및 확인 사항
            </h2>
            <ul className="space-y-2.5 text-sm text-olive-900 leading-relaxed">
              {selectedGuide.symptoms.map((sym, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-olive-700 mt-1 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Do NOT */}
          <section className="bg-alert-red-bg/60 border border-red-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-base font-bold text-alert-red-dark mb-3 flex items-center gap-1.5">
              <XCircle className="w-5 h-5" aria-hidden="true" />
              <span>절대 해서는 안 되는 행동</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-red-950 leading-relaxed">
              {selectedGuide.doNot.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-alert-red shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Call Medic When */}
          <section className="bg-white border border-khaki-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-base font-bold text-olive-950 mb-3 flex items-center gap-1.5">
              <Stethoscope className="w-5 h-5 text-olive-800" aria-hidden="true" />
              <span>즉시 의무요원·의료진 도움 요청 기준</span>
            </h2>
            <ul className="space-y-2 text-sm text-olive-900 leading-relaxed list-disc list-inside">
              {selectedGuide.callMedicWhen.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Hospital Transfer When */}
          <section className="bg-white border border-khaki-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-base font-bold text-olive-950 mb-3 flex items-center gap-1.5">
              <Ambulance className="w-5 h-5 text-olive-800" aria-hidden="true" />
              <span>전문 의료기관(응급실·군병원) 이송 필요</span>
            </h2>
            <ul className="space-y-2 text-sm text-olive-900 leading-relaxed list-disc list-inside">
              {selectedGuide.transferWhen.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <ReferenceStrip sourceIds={selectedGuide.sourceIds} onOpenAll={onOpenReferences} />
      </div>
    );
  }

  // Category List View
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">응급상황별 초기 응급처치 가이드</h1>
        <p className="text-sm text-khaki-700">
          상황을 선택하면 핵심 행동 순서, 금지 행동, 의무요원 호출 기준 및 공식 출처를 바로 확인할 수 있습니다.
        </p>
      </div>

      {/* Search + Severity Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-khaki-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="증상이나 상황 검색 (예: 화상, 경련, 출혈)"
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-khaki-200 text-sm text-olive-950 placeholder:text-khaki-600 focus:border-olive-700 focus:outline-none"
            aria-label="응급상황 검색"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-khaki-100 rounded-xl overflow-x-auto" role="tablist" aria-label="위험도 필터">
          {(
            [
              { id: 'all', label: '전체 7개' },
              { id: 'critical', label: '최상(생명위협)' },
              { id: 'high', label: '높음' },
              { id: 'moderate', label: '주의' },
            ] as { id: 'all' | SeverityLevel; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                filter === tab.id
                  ? 'bg-white text-olive-950 shadow-sm'
                  : 'text-khaki-700 hover:text-olive-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guide Cards Grid */}
      {filteredGuides.length === 0 ? (
        <div className="bg-white border border-khaki-200 rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-olive-900">검색 조건에 맞는 응급처치 항목이 없습니다.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFilter('all');
            }}
            className="mt-3 px-4 h-10 rounded-xl bg-olive-800 text-white text-xs font-semibold hover:bg-olive-900"
          >
            전체 항목 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGuides.map((guide, index) => {
            const isCritical = guide.severity === 'critical';
            const isHigh = guide.severity === 'high';
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => onSelectGuide(guide.id)}
                className={`text-left rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors min-h-[176px] ${
                  isCritical
                    ? 'bg-white border-red-200 hover:border-alert-red'
                    : 'bg-white border-khaki-200 hover:border-olive-700'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-bold ${
                        isCritical
                          ? 'text-alert-red'
                          : isHigh
                          ? 'text-alert-amber'
                          : 'text-olive-800'
                      }`}
                    >
                      {guide.severityLabel}
                    </span>
                    <span className="font-mono text-khaki-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-olive-950">{guide.title}</h2>
                  <p className="text-xs sm:text-sm text-khaki-700 leading-relaxed line-clamp-2">
                    {guide.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-khaki-100 text-xs font-semibold text-olive-900">
                  <span>{guide.steps.length}단계 처치 순서 보기</span>
                  <ChevronRight className="w-4 h-4 text-khaki-600" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
