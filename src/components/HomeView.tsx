import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ThermometerSun,
  GraduationCap,
  CheckSquare,
  ChevronRight,
  Droplets,
  Plus,
  Minus,
  FileText,
  Info,
  Phone,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { AppView, EmergencyId, HeatSubTab, SavedQuizBest, SavedSelfCheck } from '../types/app';
import { HERO_MEDIA } from '../data/emergencyGuides';
import { MEDICAL_DISCLAIMER } from '../data/references';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onOpenGuide: (id: EmergencyId) => void;
  onOpenHeat: (tab: HeatSubTab) => void;
  lastCheck: SavedSelfCheck | null;
  quizBest: SavedQuizBest | null;
}

const HYDRATION_STORAGE_KEY = 'soldier_care_hydration_v1';

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getKoreanDateAndTip() {
  const now = new Date();
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  const dateText = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${weekdays[now.getDay()]})`;
  const month = now.getMonth() + 1;

  if (month >= 5 && month <= 9) {
    return {
      dateText,
      seasonTitle: '온열질환 집중 예방 시기',
      tip: '갈증을 느끼기 전에 물을 자주 마시고, 낮 12~17시 무리한 야외훈련은 조정하며 어지러움·메스꺼움 시 즉시 중단하세요.',
    };
  }
  if (month === 11 || month === 12 || month <= 2) {
    return {
      dateText,
      seasonTitle: '한랭·건조기 안전 및 연중 온열 대비',
      tip: '동계 훈련 시 젖은 의복을 즉시 교체해 저체온증을 예방하고, 격렬한 행군·실내훈련 중에도 규칙적인 수분 보충을 유지하세요.',
    };
  }
  return {
    dateText,
    seasonTitle: '훈련 전후 건강 상태 점검 안내',
    tip: '일교차가 큰 환절기에는 체온 유지와 수분 섭취를 함께 챙기고, 이상 증상 발생 시 즉시 의무요원에게 보고하세요.',
  };
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenGuide,
  onOpenHeat,
  lastCheck,
  quizBest,
}) => {
  const { dateText, seasonTitle, tip } = useMemo(() => getKoreanDateAndTip(), []);
  const [heroImgError, setHeroImgError] = useState(false);

  const [cups, setCups] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(HYDRATION_STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw) as { date: string; cups: number };
      return parsed.date === getTodayKey() ? parsed.cups : 0;
    } catch {
      return 0;
    }
  });

  const updateCups = (delta: number) => {
    setCups((prev) => {
      const next = Math.max(0, Math.min(20, prev + delta));
      try {
        localStorage.setItem(HYDRATION_STORAGE_KEY, JSON.stringify({ date: getTodayKey(), cups: next }));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-khaki-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-khaki-700 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="tabular-nums">{dateText}</span>
              <span aria-hidden="true">·</span>
              <span>{seasonTitle}</span>
              <span aria-hidden="true">·</span>
              <span>회원가입 없는 오프라인 지원</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-olive-950 tracking-tight leading-[1.22]">
              군 장병 응급처치 및
              <br className="hidden sm:block" /> 온열질환 예방 통합 건강관리
            </h1>

            <p className="text-sm sm:text-base text-khaki-700 leading-relaxed max-w-xl">
              {tip}
            </p>
          </div>

          <div className="space-y-3">
            {/* Primary Focal Anchor: Emergency Button */}
            <button
              type="button"
              onClick={() => onNavigate(AppView.EMERGENCY)}
              className="w-full h-14 sm:h-16 rounded-2xl bg-alert-red hover:bg-alert-red-dark active:scale-[0.99] text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 transition-all"
            >
              <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden="true" />
              <span>응급상황 발생 — 즉시 대응하기</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="tel:119"
                className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-xl border border-red-200 bg-alert-red-bg text-alert-red-dark font-semibold text-sm hover:bg-red-100 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">119 바로 신고</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenHeat('emergency')}
                className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-xl border border-khaki-200 bg-olive-50 text-olive-900 font-medium text-sm hover:bg-olive-100 transition-colors whitespace-nowrap"
              >
                <ThermometerSun className="w-4 h-4" aria-hidden="true" />
                <span>열사병·온열 응급대처</span>
              </button>
              <PWAInstallButton />
            </div>
          </div>
        </div>

        {/* Visual Hero Frame */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-khaki-200 bg-olive-900 min-h-[220px] lg:min-h-0">
          {!heroImgError ? (
            <img
              src={HERO_MEDIA.fieldMedic}
              alt="야외 천막 아래 정돈된 군용 구급낭과 수통"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-olive-800 flex flex-col items-center justify-center p-8 text-white/90 text-center">
              <ShieldCheck className="w-12 h-12 mb-3 text-white/80" />
              <p className="font-display font-bold text-lg">장병응급케어</p>
              <p className="text-xs text-white/70 mt-1">공식 국가기관 지침 기반</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-olive-950/85 via-olive-950/25 to-transparent flex flex-col justify-end p-5 sm:p-6">
            <p className="text-xs text-white/80 font-medium">공식 지침 기반 현장 응급 보조</p>
            <p className="text-sm sm:text-base font-semibold text-white mt-1 leading-snug">
              질병관리청 · 대한심폐소생협회(2025) · 소방청 · 중앙응급의료센터 자료 수록
            </p>
          </div>
        </div>
      </section>

      {/* Core 4 Pillars Navigation Grid */}
      <section aria-labelledby="core-features-heading">
        <div className="flex items-end justify-between gap-4 mb-4">
          <h2 id="core-features-heading" className="text-lg sm:text-xl font-bold text-olive-950">
            핵심 건강관리 메뉴
          </h2>
          <p className="text-xs text-khaki-700 hidden sm:block">
            필요한 기능을 한 번의 터치로 바로 실행할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate(AppView.GUIDES)}
            className="text-left bg-white border border-khaki-200 hover:border-olive-600 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[164px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-olive-100 text-olive-900 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <ChevronRight className="w-5 h-5 text-khaki-500 mt-1" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-olive-950">응급처치 가이드</h3>
              <p className="text-xs text-khaki-700 mt-1 leading-relaxed">
                심정지·온열질환·저체온증·출혈·화상·골절·실신 7개 상황 단계별 처치
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenHeat('checker')}
            className="text-left bg-white border border-khaki-200 hover:border-olive-600 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[164px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-alert-amber flex items-center justify-center shrink-0">
                <ThermometerSun className="w-5 h-5" aria-hidden="true" />
              </div>
              <ChevronRight className="w-5 h-5 text-khaki-500 mt-1" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-olive-950">온열질환 예방·자가점검</h3>
              <p className="text-xs text-khaki-700 mt-1 leading-relaxed">
                증상·수분·피로도 체크로 위험 신호를 확인하고 예방수칙을 실천
              </p>
              {lastCheck && (
                <p className="text-[11px] font-medium text-olive-800 mt-2">
                  최근 점검: {lastCheck.riskLabel}
                </p>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(AppView.EDUCATION)}
            className="text-left bg-white border border-khaki-200 hover:border-olive-600 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[164px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-olive-100 text-olive-900 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <ChevronRight className="w-5 h-5 text-khaki-500 mt-1" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-olive-950">건강교육 자료</h3>
              <p className="text-xs text-khaki-700 mt-1 leading-relaxed">
                훈련 전 점검, 수분 섭취, 생존 사슬, 보고 절차 카드뉴스 6편
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(AppView.QUIZ)}
            className="text-left bg-white border border-khaki-200 hover:border-olive-600 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[164px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-olive-100 text-olive-900 flex items-center justify-center shrink-0">
                <CheckSquare className="w-5 h-5" aria-hidden="true" />
              </div>
              <ChevronRight className="w-5 h-5 text-khaki-500 mt-1" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-olive-950">응급처치 퀴즈</h3>
              <p className="text-xs text-khaki-700 mt-1 leading-relaxed">
                상황별 객관식 14문항 풀이와 정답·해설·올바른 대처 학습
              </p>
              {quizBest && (
                <p className="text-[11px] font-medium text-olive-800 mt-2 tabular-nums">
                  최고 기록: {quizBest.score}/{quizBest.total}
                </p>
              )}
            </div>
          </button>
        </div>
      </section>

      {/* Secondary Row: Fast Critical Shortcuts + Hydration Reminder */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-olive-50 border border-khaki-200 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-olive-950 mb-3">자주 찾는 긴급 상황 바로가기</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {(
              [
                { id: 'cardiac_arrest', label: '심정지 · CPR 리듬', critical: true },
                { id: 'heat', label: '열사병 · 냉각 조치', critical: true },
                { id: 'bleeding', label: '출혈 · 직접 압박', critical: false },
                { id: 'burn', label: '화상 · 물로 식히기', critical: false },
                { id: 'sprain_fracture', label: '염좌 · 골절 RICE', critical: false },
                { id: 'hypothermia', label: '저체온증 보온', critical: false },
              ] as { id: EmergencyId; label: string; critical: boolean }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenGuide(item.id)}
                className={`h-12 px-3 rounded-xl border text-xs sm:text-sm font-semibold text-left flex items-center justify-between gap-1 transition-colors ${
                  item.critical
                    ? 'bg-alert-red-bg border-red-200 text-alert-red-dark hover:bg-red-100'
                    : 'bg-white border-khaki-200 text-olive-900 hover:border-olive-600'
                }`}
              >
                <span className="truncate">{item.label}</span>
                <ChevronRight className="w-4 h-4 shrink-0 opacity-70" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Local Hydration Counter (No PII, localStorage only) */}
        <div className="lg:col-span-5 bg-white border border-khaki-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-olive-950 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-sky-700" aria-hidden="true" />
                <span>오늘 수분 섭취 메모</span>
              </h3>
              <p className="text-xs text-khaki-700 mt-1">
                갈증을 느끼기 전에 소량씩 자주 마시는 습관을 기릅니다. (기기에만 저장)
              </p>
            </div>
            <span className="font-mono text-2xl font-bold text-olive-950 tabular-nums shrink-0">
              {cups}<span className="text-sm font-medium text-khaki-600 ml-0.5">잔</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateCups(-1)}
              className="h-11 w-11 rounded-xl border border-khaki-200 bg-olive-50 hover:bg-olive-100 text-olive-900 flex items-center justify-center shrink-0"
              aria-label="수분 섭취 1잔 줄이기"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => updateCups(1)}
              className="flex-1 h-11 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>물 1잔 추가 기록</span>
            </button>
          </div>
          <p className="text-[11px] text-khaki-600">
            참고: 개인 체격·훈련 강도·건강 상태(신장질환 등)에 따라 적정 섭취량은 달라질 수 있습니다.
          </p>
        </div>
      </section>

      {/* Transparency & Documentation Links */}
      <section className="border-t border-khaki-200 pt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate(AppView.QR_SHARE)}
            className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-olive-800 hover:bg-olive-900 text-sm font-semibold text-white transition-colors"
          >
            <QrCode className="w-4 h-4" aria-hidden="true" />
            <span>QR코드 공유·저장</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(AppView.REFERENCES)}
            className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-white border border-khaki-200 hover:border-olive-600 text-sm font-medium text-olive-900 transition-colors"
          >
            <FileText className="w-4 h-4 text-olive-700" aria-hidden="true" />
            <span>공식 참고자료 및 출처</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(AppView.PROJECT)}
            className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-white border border-khaki-200 hover:border-olive-600 text-sm font-medium text-olive-900 transition-colors"
          >
            <Info className="w-4 h-4 text-olive-700" aria-hidden="true" />
            <span>프로젝트 개발 정리</span>
          </button>
        </div>

        <p className="text-xs text-khaki-700 leading-relaxed">
          {MEDICAL_DISCLAIMER}
        </p>
      </section>
    </div>
  );
};
