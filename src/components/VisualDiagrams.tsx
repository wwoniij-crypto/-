import React from 'react';
import { DiagramType } from '../types/app';

interface VisualDiagramProps {
  type: DiagramType;
}

export const VisualDiagram: React.FC<VisualDiagramProps> = ({ type }) => {
  if (type === 'cooling_points') {
    return (
      <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
        <p className="text-xs font-semibold text-olive-800 mb-3">급속 냉각 3대 혈관 부위 도해</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <svg
            viewBox="0 0 220 210"
            className="w-full max-w-[200px] mx-auto h-auto"
            role="img"
            aria-label="목, 겨드랑이 밑, 사타구니 냉각 부위를 표시한 인체 도해"
          >
            {/* Head */}
            <circle cx="110" cy="30" r="18" fill="#E9EFE9" stroke="#283D2D" strokeWidth="2.5" />
            {/* Neck */}
            <rect x="102" y="48" width="16" height="12" fill="#E9EFE9" stroke="#283D2D" strokeWidth="2" />
            {/* Torso */}
            <path
              d="M72 62 C78 58 142 58 148 62 L156 122 L134 128 L134 198 L114 198 L112 134 L108 134 L106 198 L86 198 L86 128 L64 122 Z"
              fill="#FFFFFF"
              stroke="#283D2D"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Arms */}
            <path d="M72 64 L48 118 L60 124 L79 80" fill="#E9EFE9" stroke="#283D2D" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M148 64 L172 118 L160 124 L141 80" fill="#E9EFE9" stroke="#283D2D" strokeWidth="2.2" strokeLinejoin="round" />
            {/* Cooling target highlights */}
            <circle cx="110" cy="54" r="9" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
            <circle cx="77" cy="84" r="9" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
            <circle cx="143" cy="84" r="9" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
            <circle cx="96" cy="128" r="9" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
            <circle cx="124" cy="128" r="9" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
            {/* Labels */}
            <line x1="119" y1="54" x2="178" y2="38" stroke="#0369A1" strokeWidth="1.5" />
            <text x="180" y="42" fontSize="11" fontWeight="700" fill="#0C4A6E">목</text>
            <line x1="152" y1="84" x2="180" y2="84" stroke="#0369A1" strokeWidth="1.5" />
            <text x="182" y="88" fontSize="11" fontWeight="700" fill="#0C4A6E">겨드랑이</text>
            <line x1="133" y1="128" x2="178" y2="144" stroke="#0369A1" strokeWidth="1.5" />
            <text x="180" y="148" fontSize="11" fontWeight="700" fill="#0C4A6E">사타구니</text>
          </svg>
          <div className="space-y-2.5 text-sm text-olive-900">
            <div className="bg-white border border-khaki-200 rounded-xl p-3">
              <strong className="block text-xs text-sky-900 mb-0.5">1. 목 양옆</strong>
              <span>얼음주머니나 찬 물수건을 대어 뇌로 가는 혈류의 열기를 낮춥니다.</span>
            </div>
            <div className="bg-white border border-khaki-200 rounded-xl p-3">
              <strong className="block text-xs text-sky-900 mb-0.5">2. 겨드랑이 밑</strong>
              <span>큰 혈관이 지나가는 양쪽 겨드랑이를 동시에 식힙니다.</span>
            </div>
            <div className="bg-white border border-khaki-200 rounded-xl p-3">
              <strong className="block text-xs text-sky-900 mb-0.5">3. 사타구니(서혜부)</strong>
              <span>허벅지 안쪽 위를 냉각해 중심 체온 하강 속도를 높입니다.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'survival_chain') {
    const chain = [
      { n: '1', label: '조기 인지\n및 신고', desc: '119·의무요원' },
      { n: '2', label: '신속한\n심폐소생술', desc: '100~120회/분' },
      { n: '3', label: '조기 제세동\n(AED)', desc: '즉시 패드 부착' },
      { n: '4', label: '전문소생술\n및 집중치료', desc: '의료기관 이송' },
      { n: '5', label: '재활 및\n회복', desc: '2025년 추가' },
    ];
    return (
      <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
        <p className="text-xs font-semibold text-olive-800 mb-3">2025년 한국 통합 생존 사슬 (5단계)</p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {chain.map((step) => (
            <div
              key={step.n}
              className="bg-white border border-khaki-200 rounded-xl p-3 text-center flex flex-col items-center justify-between"
            >
              <span className="font-mono text-xs font-bold text-white bg-olive-800 w-6 h-6 rounded-full flex items-center justify-center mb-2 tabular-nums">
                {step.n}
              </span>
              <p className="text-xs font-bold text-olive-950 whitespace-pre-line leading-snug mb-1">
                {step.label}
              </p>
              <span className="text-[11px] text-khaki-700">{step.desc}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'report_flow') {
    const flow = [
      { n: '01', title: '현장 안전·반응 확인', sub: '2차 사고 예방 · 의식/호흡 체크' },
      { n: '02', title: '초기 처치 즉시 착수', sub: 'CPR · 냉각 · 지혈 중단 없이 시행' },
      { n: '03', title: '동시 신고·전파', sub: '119 신고 + 부대 의무요원·당직 보고' },
      { n: '04', title: '이송로 확보·인계', sub: '구급차 진입 안내 · 경위 전달' },
    ];
    return (
      <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
        <p className="text-xs font-semibold text-olive-800 mb-3">응급상황 보고 및 대응 흐름</p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          {flow.map((item) => (
            <div key={item.n} className="bg-white border border-khaki-200 rounded-xl p-3">
              <span className="font-mono text-xs font-bold text-olive-700 tabular-nums">{item.n}</span>
              <p className="text-sm font-bold text-olive-950 mt-1">{item.title}</p>
              <p className="text-xs text-khaki-700 mt-1 leading-relaxed">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'rice_principle') {
    const items = [
      { code: 'R', title: '안정 (Rest)', desc: '즉시 활동 중단, 환부 고정' },
      { code: 'I', title: '냉찜질 (Ice)', desc: '수건에 싸서 15분 내외 적용' },
      { code: 'C', title: '압박 (Compression)', desc: '순환 유지하며 탄력붕대 압박' },
      { code: 'E', title: '거상 (Elevation)', desc: '부기 감소를 위해 심장보다 높게' },
    ];
    return (
      <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
        <p className="text-xs font-semibold text-olive-800 mb-3">염좌·타박상 초기 대처 RICE 원칙</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {items.map((it) => (
            <div key={it.code} className="bg-white border border-khaki-200 rounded-xl p-3">
              <span className="font-mono text-lg font-bold text-olive-800">{it.code}</span>
              <p className="text-xs font-bold text-olive-950 mt-0.5">{it.title}</p>
              <p className="text-[11px] text-khaki-700 mt-1 leading-snug">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'cpr_chest') {
    return (
      <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
        <p className="text-xs font-semibold text-olive-800 mb-3">핵심 응급 숫자 한눈에 보기</p>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-white border border-khaki-200 rounded-xl p-3">
            <p className="font-mono text-lg sm:text-xl font-bold text-olive-900 tabular-nums">100~120</p>
            <p className="text-[11px] text-khaki-700 mt-1">분당 가슴압박 횟수</p>
          </div>
          <div className="bg-white border border-khaki-200 rounded-xl p-3">
            <p className="font-mono text-lg sm:text-xl font-bold text-olive-900 tabular-nums">약 5cm</p>
            <p className="text-[11px] text-khaki-700 mt-1">성인 압박 깊이</p>
          </div>
          <div className="bg-white border border-khaki-200 rounded-xl p-3">
            <p className="font-mono text-lg sm:text-xl font-bold text-olive-900 tabular-nums">10~20분</p>
            <p className="text-[11px] text-khaki-700 mt-1">화상 흐르는 물 냉각</p>
          </div>
        </div>
      </div>
    );
  }

  // hydration_plan
  return (
    <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 sm:p-5">
      <p className="text-xs font-semibold text-olive-800 mb-3">온열질환 3대 예방 행동수칙</p>
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="bg-white border border-khaki-200 rounded-xl p-3">
          <p className="text-sm font-bold text-olive-950">물 자주 마시기</p>
          <p className="text-[11px] text-khaki-700 mt-1">갈증 전 규칙 섭취</p>
        </div>
        <div className="bg-white border border-khaki-200 rounded-xl p-3">
          <p className="text-sm font-bold text-olive-950">시원하게 지내기</p>
          <p className="text-[11px] text-khaki-700 mt-1">그늘·모자·헐렁한 옷</p>
        </div>
        <div className="bg-white border border-khaki-200 rounded-xl p-3">
          <p className="text-sm font-bold text-olive-950">더울 때 휴식</p>
          <p className="text-[11px] text-khaki-700 mt-1 tabular-nums">낮 12~17시 자제</p>
        </div>
      </div>
    </div>
  );
};
