import React from 'react';
import {
  Home,
  BookOpen,
  ThermometerSun,
  GraduationCap,
  CheckSquare,
  AlertTriangle,
} from 'lucide-react';
import { AppView } from '../types/app';
import { BrandMark } from './BrandMark';

interface HeaderNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const DESKTOP_LINKS: { view: AppView; label: string }[] = [
  { view: AppView.HOME, label: '홈' },
  { view: AppView.GUIDES, label: '응급처치' },
  { view: AppView.HEAT, label: '온열질환' },
  { view: AppView.EDUCATION, label: '건강교육' },
  { view: AppView.QUIZ, label: '퀴즈' },
];

const MOBILE_TABS: { view: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { view: AppView.HOME, label: '홈', icon: Home },
  { view: AppView.GUIDES, label: '응급처치', icon: BookOpen },
  { view: AppView.HEAT, label: '온열질환', icon: ThermometerSun },
  { view: AppView.EDUCATION, label: '건강교육', icon: GraduationCap },
  { view: AppView.QUIZ, label: '퀴즈', icon: CheckSquare },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({ currentView, onNavigate }) => {
  return (
    <>
      {/* Desktop & Mobile Top Bar (mobile height 48px, combined with 60px bottom bar = 108px <= 15% of 844px) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-khaki-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate(AppView.HOME)}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:rounded-lg"
            aria-label="장병응급케어 홈으로 이동"
          >
            <BrandMark size={28} />
            <span className="font-display text-base md:text-lg font-bold tracking-tight text-olive-950 whitespace-nowrap shrink-0">
              장병응급케어
            </span>
          </button>

          {/* Zone 2: Desktop 5 single-line text links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="주요 메뉴">
            {DESKTOP_LINKS.map((item) => {
              const active =
                currentView === item.view ||
                (item.view === AppView.GUIDES && currentView === AppView.EMERGENCY);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate(item.view)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 ${
                    active
                      ? 'text-olive-950 border-olive-800 font-semibold'
                      : 'text-khaki-700 border-transparent hover:text-olive-950 hover:border-khaki-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => onNavigate(AppView.EMERGENCY)}
            className={`inline-flex items-center gap-1.5 px-3 md:px-4 h-9 md:h-10 rounded-xl text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              currentView === AppView.EMERGENCY
                ? 'bg-alert-red-dark text-white'
                : 'bg-alert-red hover:bg-alert-red-dark text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
            <span>응급상황 발생</span>
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-khaki-200 pb-safe"
        aria-label="모바일 하단 탭"
      >
        <div className="grid grid-cols-5 h-[60px] items-center">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = currentView === tab.view;
            return (
              <button
                key={tab.view}
                type="button"
                onClick={() => onNavigate(tab.view)}
                className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
                  active ? 'text-olive-900 font-semibold' : 'text-khaki-600 hover:text-olive-800'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} aria-hidden="true" />
                <span className="text-[11px] leading-none mt-1 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
