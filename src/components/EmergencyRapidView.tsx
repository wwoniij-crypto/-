import React from 'react';
import { Phone, AlertTriangle, ChevronRight, ArrowLeft, ShieldAlert, ThermometerSun, HeartPulse } from 'lucide-react';
import { EMERGENCY_GUIDES } from '../data/emergencyGuides';
import { MILITARY_VERIFICATION_NOTICE } from '../data/references';
import { EmergencyId, HeatSubTab } from '../types/app';

interface EmergencyRapidViewProps {
  onBack: () => void;
  onOpenGuide: (id: EmergencyId) => void;
  onOpenHeat: (tab: HeatSubTab) => void;
}

export const EmergencyRapidView: React.FC<EmergencyRapidViewProps> = ({
  onBack,
  onOpenGuide,
  onOpenHeat,
}) => {
  const criticalGuides = EMERGENCY_GUIDES.filter((g) => g.severity === 'critical');
  const otherGuides = EMERGENCY_GUIDES.filter((g) => g.severity !== 'critical');

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-11 px-3 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-medium inline-flex items-center gap-1.5 shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>뒤로</span>
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-alert-red-dark">
            응급상황 신속 대응
          </h1>
          <p className="text-xs sm:text-sm text-khaki-700">
            긴 설명 없이 즉시 실행할 행동과 상황을 먼저 선택하세요.
          </p>
        </div>
      </div>

      {/* Primary Action Strip: Call 119 + Military Medic Request */}
      <section className="bg-alert-red-bg border border-red-200 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-alert-red shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-alert-red-dark">
              생명 위협 의심 시 지체 없이 119 신고 및 의무요원 호출
            </h2>
            <p className="text-sm text-red-950/85 mt-1 leading-relaxed">
              의식 없음 · 정상 호흡 없음 · 헛소리/경련/40℃ 초과 고열 · 멈추지 않는 대출혈 · 흉통/호흡곤란
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="tel:119"
            className="h-14 sm:h-16 rounded-2xl bg-alert-red hover:bg-alert-red-dark text-white font-bold text-lg flex items-center justify-center gap-2.5 transition-colors"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            <span className="tabular-nums">119 응급신고 전화 연결</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenGuide('cardiac_arrest')}
            className="h-14 sm:h-16 rounded-2xl bg-white border-2 border-alert-red text-alert-red-dark hover:bg-red-50 font-bold text-base flex items-center justify-center gap-2 transition-colors"
          >
            <HeartPulse className="w-5 h-5" aria-hidden="true" />
            <span>심정지 · CPR 리듬 바로 시작</span>
          </button>
        </div>

        {/* 119 essential information checklist */}
        <div className="bg-white border border-red-200/80 rounded-2xl p-4">
          <p className="text-xs font-bold text-olive-950 mb-2">
            신고 시 꼭 전달할 4가지 (스피커폰으로 통화하며 처치 유지)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-olive-900">
            <div><strong className="font-mono text-alert-red-dark mr-1">1.</strong>부대명·훈련장 위치 또는 주변 지형지물</div>
            <div><strong className="font-mono text-alert-red-dark mr-1">2.</strong>환자 수 · 대략적인 상태 및 발생 경위</div>
            <div><strong className="font-mono text-alert-red-dark mr-1">3.</strong>의식 유무 · 정상 호흡 유무</div>
            <div><strong className="font-mono text-alert-red-dark mr-1">4.</strong>현재 시행 중인 응급처치 (CPR·냉각·지혈 등)</div>
          </div>
        </div>
      </section>

      {/* Military Medical Support Notice */}
      <section className="bg-white border border-khaki-200 rounded-2xl p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-olive-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5">
          <h3 className="text-sm sm:text-base font-bold text-olive-950">
            군부대 의무요원 및 응급의료 지원체계 동시 요청
          </h3>
          <p className="text-sm text-olive-900 leading-relaxed">
            현장 처치자와 보고자를 즉시 나누어, 소속 부대 <strong>의무요원·의무실 및 당직사관·지휘관</strong>에게 상황을 동시에 전파하고 구급차 진입로 안내 인원을 배치하세요.
          </p>
          <p className="text-xs text-khaki-700 leading-relaxed pt-1">
            {MILITARY_VERIFICATION_NOTICE}
          </p>
        </div>
      </section>

      {/* Critical Emergency Protocols */}
      <section aria-labelledby="critical-protocols-heading">
        <h2 id="critical-protocols-heading" className="text-base font-bold text-alert-red-dark mb-3">
          최응급 상황 (즉시 실행)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {criticalGuides.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => (guide.id === 'heat' ? onOpenHeat('emergency') : onOpenGuide(guide.id))}
              className="text-left bg-white border-2 border-red-200 hover:border-alert-red rounded-2xl p-5 flex items-center justify-between gap-4 transition-colors min-h-[96px]"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-alert-red">{guide.severityLabel}</p>
                <p className="text-lg font-bold text-olive-950">{guide.title}</p>
                <p className="text-xs text-khaki-700 line-clamp-2">{guide.steps[0]?.action}</p>
              </div>
              <ChevronRight className="w-6 h-6 text-alert-red shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Other Emergency Protocols */}
      <section aria-labelledby="other-protocols-heading">
        <h2 id="other-protocols-heading" className="text-base font-bold text-olive-950 mb-3">
          기타 응급상황 선택
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {otherGuides.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => onOpenGuide(guide.id)}
              className="text-left bg-white border border-khaki-200 hover:border-olive-700 rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors min-h-[80px]"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-khaki-700">{guide.severityLabel}</p>
                <p className="text-base font-bold text-olive-950 mt-0.5">{guide.title}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-khaki-500 shrink-0" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => onOpenHeat('checker')}
            className="text-left bg-olive-50 border border-khaki-200 hover:border-olive-700 rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors min-h-[80px]"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-olive-800 flex items-center gap-1">
                <ThermometerSun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>자가점검</span>
              </p>
              <p className="text-base font-bold text-olive-950 mt-0.5">온열질환 위험도 확인</p>
            </div>
            <ChevronRight className="w-5 h-5 text-olive-700 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
