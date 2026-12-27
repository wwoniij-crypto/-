import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>홈 화면에 앱 설치 (오프라인 사용)</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>iPhone 홈 화면에 추가</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="ios-install-title">
            <div className="w-full max-w-sm rounded-2xl bg-white border border-khaki-200 p-6">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 id="ios-install-title" className="text-base font-bold text-olive-950">
                  iPhone / iPad 홈 화면에 추가
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-10 h-10 -mr-2 -mt-2 flex items-center justify-center rounded-lg text-khaki-700 hover:bg-khaki-100"
                  aria-label="닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-olive-900 leading-relaxed list-decimal list-inside">
                <li>Safari 하단 또는 상단의 <strong>공유</strong> 버튼을 누릅니다.</li>
                <li>목록에서 <strong>홈 화면에 추가</strong>를 선택합니다.</li>
                <li>우측 상단 <strong>추가</strong>를 누르면 오프라인에서도 빠르게 열 수 있습니다.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full h-11 rounded-xl bg-olive-800 text-white text-sm font-semibold hover:bg-olive-900"
              >
                확인
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
