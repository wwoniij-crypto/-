import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { AppView, EmergencyId, HeatSubTab, SavedQuizBest, SavedSelfCheck } from './types/app';
import { HeaderNav } from './components/HeaderNav';
import { HomeView } from './components/HomeView';
import { EmergencyRapidView } from './components/EmergencyRapidView';
import { GuidesView } from './components/GuidesView';
import { HeatView } from './components/HeatView';
import { EducationView } from './components/EducationView';
import { QuizView } from './components/QuizView';
import { ReferencesView } from './components/ReferencesView';
import { ProjectInfoView } from './components/ProjectInfoView';
import { QRShareView } from './components/QRShareView';
import { useOnlineStatus } from './hooks/useOnlineStatus';

const LAST_CHECK_KEY = 'soldier_care_last_check_v1';
const QUIZ_BEST_KEY = 'soldier_care_quiz_best_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [selectedGuideId, setSelectedGuideId] = useState<EmergencyId | null>(null);
  const [heatTab, setHeatTab] = useState<HeatSubTab>('checker');
  const isOnline = useOnlineStatus();

  const [lastCheck, setLastCheck] = useState<SavedSelfCheck | null>(() => {
    try {
      const raw = localStorage.getItem(LAST_CHECK_KEY);
      return raw ? (JSON.parse(raw) as SavedSelfCheck) : null;
    } catch {
      return null;
    }
  });

  const [quizBest, setQuizBest] = useState<SavedQuizBest | null>(() => {
    try {
      const raw = localStorage.getItem(QUIZ_BEST_KEY);
      return raw ? (JSON.parse(raw) as SavedQuizBest) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentView, selectedGuideId, heatTab]);

  const handleNavigate = (view: AppView) => {
    if (view === AppView.GUIDES) {
      setSelectedGuideId(null);
    }
    setCurrentView(view);
  };

  const handleOpenGuide = (id: EmergencyId) => {
    setSelectedGuideId(id);
    setCurrentView(AppView.GUIDES);
  };

  const handleOpenHeat = (tab: HeatSubTab) => {
    setHeatTab(tab);
    setCurrentView(AppView.HEAT);
  };

  const handleSaveCheck = (result: SavedSelfCheck) => {
    setLastCheck(result);
    try {
      localStorage.setItem(LAST_CHECK_KEY, JSON.stringify(result));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveQuizBest = (score: number, total: number) => {
    const now = new Date();
    const date = `${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()}`;
    setQuizBest((prev) => {
      if (prev && prev.total === total && prev.score >= score) {
        return prev;
      }
      const next: SavedQuizBest = { score, total, date };
      try {
        localStorage.setItem(QUIZ_BEST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-khaki-50 text-olive-950">
      <HeaderNav currentView={currentView} onNavigate={handleNavigate} />

      {!isOnline && (
        <div
          className="bg-amber-600 text-white text-xs font-semibold px-4 py-2 text-center flex items-center justify-center gap-2"
          role="status"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>오프라인 상태 — 기기에 저장된 응급처치 지침을 정상적으로 이용할 수 있습니다.</span>
        </div>
      )}

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-24 md:pb-12">
        {currentView === AppView.HOME && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenGuide={handleOpenGuide}
            onOpenHeat={handleOpenHeat}
            lastCheck={lastCheck}
            quizBest={quizBest}
          />
        )}

        {currentView === AppView.EMERGENCY && (
          <EmergencyRapidView
            onBack={() => handleNavigate(AppView.HOME)}
            onOpenGuide={handleOpenGuide}
            onOpenHeat={handleOpenHeat}
          />
        )}

        {currentView === AppView.GUIDES && (
          <GuidesView
            selectedGuideId={selectedGuideId}
            onSelectGuide={setSelectedGuideId}
            onOpenHeat={handleOpenHeat}
            onOpenReferences={() => handleNavigate(AppView.REFERENCES)}
          />
        )}

        {currentView === AppView.HEAT && (
          <HeatView
            activeTab={heatTab}
            onTabChange={setHeatTab}
            onSaveCheck={handleSaveCheck}
            onOpenReferences={() => handleNavigate(AppView.REFERENCES)}
          />
        )}

        {currentView === AppView.EDUCATION && (
          <EducationView onOpenReferences={() => handleNavigate(AppView.REFERENCES)} />
        )}

        {currentView === AppView.QUIZ && (
          <QuizView bestScore={quizBest} onSaveBest={handleSaveQuizBest} />
        )}

        {currentView === AppView.REFERENCES && (
          <ReferencesView onBack={() => handleNavigate(AppView.HOME)} />
        )}

        {currentView === AppView.PROJECT && (
          <ProjectInfoView onBack={() => handleNavigate(AppView.HOME)} />
        )}

        {currentView === AppView.QR_SHARE && (
          <QRShareView onBack={() => handleNavigate(AppView.HOME)} />
        )}
      </main>

      <footer className="hidden md:block border-t border-khaki-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-khaki-700">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-olive-950">장병응급케어</span>
            <span aria-hidden="true">·</span>
            <span>공식 국가기관 및 전문학회 자료 기반 교육·응급 보조 서비스</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate(AppView.QR_SHARE)}
              className="hover:text-olive-950 underline underline-offset-4 whitespace-nowrap"
            >
              QR코드 공유
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(AppView.REFERENCES)}
              className="hover:text-olive-950 underline underline-offset-4 whitespace-nowrap"
            >
              공식 참고자료
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(AppView.PROJECT)}
              className="hover:text-olive-950 underline underline-offset-4 whitespace-nowrap"
            >
              프로젝트 개발 정리
            </button>
            <a
              href="tel:119"
              className="font-semibold text-alert-red hover:text-alert-red-dark whitespace-nowrap tabular-nums"
            >
              응급신고 119
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
