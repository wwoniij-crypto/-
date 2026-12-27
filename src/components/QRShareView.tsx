import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ArrowLeft, Copy, Check, Download, AlertTriangle, RotateCcw, ExternalLink } from 'lucide-react';

interface QRShareViewProps {
  onBack: () => void;
}

const DEFAULT_SHARED_URL =
  'https://ais-pre-wfn4764lx2sdblv54q3qnr-350413786436.asia-east1.run.app';

function getInitialUrl(): { url: string; isDevPreview: boolean } {
  if (typeof window === 'undefined') {
    return { url: DEFAULT_SHARED_URL, isDevPreview: true };
  }
  const host = window.location.hostname;
  const isDev =
    host.includes('ais-dev-') ||
    host === 'localhost' ||
    host === '127.0.0.1';
  if (isDev) {
    return { url: DEFAULT_SHARED_URL, isDevPreview: true };
  }
  return { url: window.location.origin, isDevPreview: false };
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const QRShareView: React.FC<QRShareViewProps> = ({ onBack }) => {
  const initial = getInitialUrl();
  const [urlInput, setUrlInput] = useState(initial.url);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const trimmedUrl = urlInput.trim();
  const validUrl = isValidHttpUrl(trimmedUrl);

  useEffect(() => {
    if (!validUrl) {
      setQrDataUrl('');
      setQrError('https:// 또는 http://로 시작하는 올바른 주소를 입력해 주세요.');
      return;
    }

    let cancelled = false;
    setQrError('');
    QRCode.toDataURL(trimmedUrl, {
      errorCorrectionLevel: 'H',
      width: 560,
      margin: 3,
      color: {
        dark: '#18261B',
        light: '#FFFFFF',
      },
    })
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrError('QR코드를 생성하지 못했습니다. 주소를 다시 확인해 주세요.');
      });

    return () => {
      cancelled = true;
    };
  }, [trimmedUrl, validUrl]);

  const handleCopy = async () => {
    if (!validUrl) return;
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback hidden textarea copy for restricted iframe contexts
      const el = document.createElement('textarea');
      el.value = trimmedUrl;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        // Silent fail
      }
      document.body.removeChild(el);
    }
  };

  const handleDownloadPoster = async () => {
    if (!validUrl || !qrDataUrl) return;

    const canvas = document.createElement('canvas');
    const W = 720;
    const H = 900;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background card
    ctx.fillStyle = '#F6F7F4';
    ctx.fillRect(0, 0, W, H);

    // Top olive header bar
    ctx.fillStyle = '#283D2D';
    ctx.fillRect(0, 0, W, 132);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('장병응급케어', W / 2, 66);

    ctx.fillStyle = '#DCE5DC';
    ctx.font = '500 22px "Noto Sans KR", sans-serif';
    ctx.fillText('군 장병 응급처치 · 온열질환 예방 통합 건강관리', W / 2, 106);

    // White QR frame
    const frameX = 110;
    const frameY = 180;
    const frameSize = 500;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#D8DBCE';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameSize, frameSize, 28);
    ctx.fill();
    ctx.stroke();

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, frameX + 26, frameY + 26, frameSize - 52, frameSize - 52);

      // Footer instruction text
      ctx.fillStyle = '#18261B';
      ctx.font = 'bold 26px "Noto Sans KR", sans-serif';
      ctx.fillText('스마트폰 카메라로 스캔해 바로 이용하세요', W / 2, 742);

      ctx.fillStyle = '#575B3F';
      ctx.font = '500 18px "Noto Sans KR", sans-serif';
      ctx.fillText('별도 회원가입 없음 · 오프라인 지원 · 응급신고 119', W / 2, 782);

      ctx.fillStyle = '#6A6D4F';
      ctx.font = '400 15px monospace';
      const displayUrl =
        trimmedUrl.length > 58 ? `${trimmedUrl.slice(0, 55)}...` : trimmedUrl;
      ctx.fillText(displayUrl, W / 2, 836);

      const link = document.createElement('a');
      link.download = '장병응급케어_QR코드.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = qrDataUrl;
  };

  return (
    <div className="space-y-6 max-w-3xl">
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
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">QR코드 공유</h1>
          <p className="text-xs sm:text-sm text-khaki-700">
            스마트폰 카메라로 스캔해 장병응급케어에 바로 접속하는 QR코드를 생성·저장합니다.
          </p>
        </div>
      </div>

      {/* Important Google Login / Publish Notice */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-alert-amber shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5 text-sm text-amber-950 leading-relaxed">
          <p className="font-bold">구글 로그인 없이 누구나 접속하려면 공개 배포가 필요합니다</p>
          <p className="text-xs sm:text-sm text-amber-950/90">
            개발 미리보기 주소(<span className="font-mono">ais-dev-...</span>)는 본인 Google 계정 로그인이 필요해 공유용으로 쓸 수 없습니다.
            채팅창의 <strong>Publish(게시)</strong> 버튼으로 공개 배포한 뒤, 생성된 공개 웹 주소를 아래 입력란에 넣으면 로그인 없이 누구나 접속할 수 있는 QR코드가 바로 만들어집니다.
          </p>
        </div>
      </section>

      {/* QR Card */}
      <section className="bg-white border border-khaki-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center">
        {/* QR Display */}
        <div className="w-full max-w-[260px] shrink-0 flex flex-col items-center gap-3">
          <div className="w-full aspect-square bg-white border-2 border-khaki-200 rounded-2xl p-3 flex items-center justify-center">
            {qrDataUrl && !qrError ? (
              <img
                src={qrDataUrl}
                alt="장병응급케어 접속용 QR코드"
                className="w-full h-full object-contain rounded-lg"
              />
            ) : (
              <p className="text-xs text-khaki-700 text-center px-3 leading-relaxed">
                {qrError || 'QR코드 생성 중...'}
              </p>
            )}
          </div>
          <p className="text-xs font-medium text-khaki-700 text-center">
            오류 복원력 높음(H) · 인쇄 및 코팅 권장
          </p>
        </div>

        {/* Controls */}
        <div className="flex-1 w-full space-y-5">
          <div className="space-y-2">
            <label htmlFor="qr-url-input" className="block text-sm font-bold text-olive-950">
              QR코드에 연결할 웹사이트 주소
            </label>
            <input
              id="qr-url-input"
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://..."
              className="w-full h-12 px-4 rounded-xl bg-khaki-50 border border-khaki-200 text-sm font-mono text-olive-950 focus:border-olive-800 focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-khaki-700">
              <span>
                {initial.isDevPreview
                  ? '현재 개발 미리보기 환경이라 공유 기본 주소를 표시 중입니다.'
                  : '현재 공개 배포된 주소를 자동으로 적용했습니다.'}
              </span>
              {urlInput !== initial.url && (
                <button
                  type="button"
                  onClick={() => setUrlInput(initial.url)}
                  className="inline-flex items-center gap-1 text-olive-800 font-semibold hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>기본값 복원</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={!validUrl || !qrDataUrl}
              onClick={() => void handleDownloadPoster()}
              className="h-12 px-4 rounded-xl bg-olive-800 hover:bg-olive-900 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>QR 포스터 이미지 저장</span>
            </button>

            <button
              type="button"
              disabled={!validUrl}
              onClick={() => void handleCopy()}
              className="h-12 px-4 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 disabled:opacity-40 disabled:cursor-not-allowed text-olive-900 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-olive-800" aria-hidden="true" />
                  <span>링크 복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>링크 복사</span>
                </>
              )}
            </button>
          </div>

          {validUrl && (
            <a
              href={trimmedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-olive-800 hover:text-olive-950 underline underline-offset-4"
            >
              <span>연결 주소 새 탭에서 확인하기</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* Usage Tips */}
      <section className="bg-olive-50 border border-khaki-200 rounded-2xl p-5 space-y-2 text-sm text-olive-900">
        <h2 className="font-bold text-olive-950">활용 안내</h2>
        <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm leading-relaxed">
          <li>저장된 PNG 포스터는 생활관·훈련장 게시판, 구급낭, 교육자료에 그대로 인쇄·부착해 사용할 수 있습니다.</li>
          <li>QR코드를 스캔한 뒤 스마트폰 브라우저에서 <strong>홈 화면에 추가</strong>하면 통신이 불안정한 야외에서도 열람할 수 있습니다.</li>
        </ul>
      </section>
    </div>
  );
};
