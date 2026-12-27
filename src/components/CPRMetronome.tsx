import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';

export const CPRMetronome: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [beat, setBeat] = useState(false);
  const [compressions, setCompressions] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const BPM = 110; // Midpoint of 100~120 BPM (2025 KACPR guideline)

  const playClick = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.07);
    } catch {
      // Audio playback blocked or unavailable; visual pulse still operates
    }
  };

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (timerRef.current) window.clearInterval(timerRef.current);
      setBeat(false);
      return;
    }

    const tick = () => {
      setBeat(true);
      setCompressions((prev) => prev + 1);
      if (soundEnabled) playClick();
      window.setTimeout(() => setBeat(false), 120);
    };

    tick();
    intervalRef.current = window.setInterval(tick, Math.round(60000 / BPM));
    timerRef.current = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running, soundEnabled]);

  const handleReset = () => {
    setRunning(false);
    setCompressions(0);
    setElapsedSec(0);
    setBeat(false);
  };

  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;
  const cycleCount = compressions % 30 === 0 && compressions > 0 ? 30 : compressions % 30;
  const fullCycles = Math.floor(compressions / 30);

  return (
    <div className="bg-alert-red-bg border border-red-200 rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-bold text-alert-red-dark">
            가슴압박 리듬 도우미 (110회/분)
          </h3>
          <p className="text-xs text-red-900/80 mt-0.5">
            2025 한국 가이드라인 기준: 분당 100~120회 · 깊이 약 5cm · 압박 30 : 인공호흡 2
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white border border-red-200 text-red-900 hover:bg-red-50 min-h-[40px] whitespace-nowrap shrink-0"
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{soundEnabled ? '소리 켜짐' : '소리 꺼짐'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 items-center">
        <div className="flex justify-center">
          <div
            className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border-4 transition-transform duration-100 ${
              beat
                ? 'bg-alert-red border-red-800 text-white scale-95'
                : 'bg-white border-alert-red text-alert-red-dark scale-100'
            }`}
            aria-live="off"
          >
            <span className="font-mono text-2xl font-bold tabular-nums">{compressions}</span>
            <span className="text-[11px] font-medium mt-0.5">누적 압박</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white border border-red-200/80 rounded-xl p-2.5">
              <p className="font-mono text-base font-bold text-olive-950 tabular-nums">
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </p>
              <p className="text-[11px] text-khaki-700">경과 시간</p>
            </div>
            <div className="bg-white border border-red-200/80 rounded-xl p-2.5">
              <p className="font-mono text-base font-bold text-olive-950 tabular-nums">
                {cycleCount}/30
              </p>
              <p className="text-[11px] text-khaki-700">현재 주기</p>
            </div>
            <div className="bg-white border border-red-200/80 rounded-xl p-2.5">
              <p className="font-mono text-base font-bold text-olive-950 tabular-nums">
                {fullCycles}회
              </p>
              <p className="text-[11px] text-khaki-700">30회 완료</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((prev) => !prev)}
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-alert-red hover:bg-alert-red-dark text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{running ? '일시 정지' : '리듬 시작 (110 BPM)'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="h-12 px-4 rounded-xl bg-white border border-red-200 text-red-900 hover:bg-red-50 inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0"
              aria-label="리듬 도우미 초기화"
            >
              <RotateCcw className="w-4 h-4" />
              <span>초기화</span>
            </button>
          </div>
          <p className="text-[11px] text-red-900/75 leading-relaxed">
            인공호흡 교육을 받지 않았거나 장비가 없으면 119 또는 의무진 도착 전까지 가슴압박만 지속하세요. (110 BPM은 100~120회/분의 권장 중앙 속도입니다.)
          </p>
        </div>
      </div>
    </div>
  );
};
