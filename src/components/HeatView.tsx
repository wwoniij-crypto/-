import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Phone,
  CheckCircle2,
  RotateCcw,
  ThermometerSun,
  XCircle,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { HeatSubTab, SavedSelfCheck } from '../types/app';
import { HEAT_COMPARISON_TABLE } from '../data/educationData';
import { HERO_MEDIA } from '../data/emergencyGuides';
import { VisualDiagram } from './VisualDiagrams';
import { ReferenceStrip } from './ReferenceStrip';

interface HeatViewProps {
  activeTab: HeatSubTab;
  onTabChange: (tab: HeatSubTab) => void;
  onSaveCheck: (result: SavedSelfCheck) => void;
  onOpenReferences: () => void;
}

const RED_FLAG_SYMPTOMS = [
  { id: 'altered', label: '의식 저하 · 혼란 · 헛소리' },
  { id: 'high_fever', label: '매우 뜨거운 피부 · 40℃ 이상 고열 의심' },
  { id: 'seizure', label: '경련 · 발작 · 몸을 떨며 반응 없음' },
  { id: 'faint', label: '실신 · 쓰러진 뒤 잘 깨지 않음' },
];

const GENERAL_SYMPTOMS = [
  { id: 'headache', label: '두통' },
  { id: 'dizziness', label: '어지러움' },
  { id: 'nausea', label: '메스꺼움 · 구토' },
  { id: 'cramp', label: '근육경련 (팔·다리·복부)' },
  { id: 'heavy_sweat', label: '과도한 발한 (식은땀)' },
  { id: 'weakness', label: '극심한 무력감 · 기운 빠짐' },
];

export const HeatView: React.FC<HeatViewProps> = ({
  activeTab,
  onTabChange,
  onSaveCheck,
  onOpenReferences,
}) => {
  // Self-check states
  const [redFlags, setRedFlags] = useState<string[]>([]);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [hydration, setHydration] = useState<'good' | 'low' | 'none'>('good');
  const [fatigue, setFatigue] = useState<'low' | 'mid' | 'high'>('low');
  const [heatExposure, setHeatExposure] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Dedicated Heat Emergency tab consciousness switcher
  const [consciousness, setConsciousness] = useState<'clear' | 'impaired'>('impaired');
  const [imgErr, setImgErr] = useState(false);

  const toggleItem = (list: string[], id: string, setter: (next: string[]) => void) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    setShowResult(false);
  };

  // Rule-based non-AI evaluation strictly aligned with KDCA guidance
  const evaluation = useMemo(() => {
    if (redFlags.length > 0) {
      return {
        level: 'critical' as const,
        label: '위험 — 열사병 의심 (즉시 119·의무요원)',
        summary:
          '의식 저하·헛소리·경련·고열은 생명을 위협하는 열사병 위험 신호입니다. 자가점검을 멈추고 즉시 훈련을 중단하세요.',
        actions: [
          '즉시 훈련을 중단하고 119 신고와 부대 의무요원·지휘체계 호출을 동시에 진행하세요.',
          '시원한 그늘이나 냉방 실내로 옮기고 전투복·장비를 느슨하게 풀어주세요.',
          '몸에 시원한 물을 적셔 바람을 쐬고 목·겨드랑이·사타구니에 얼음주머니를 대세요.',
          '의식이 흐리거나 없으면 절대 물이나 음료를 입에 넣지 마세요.',
        ],
      };
    }

    const hasSevereGeneral =
      symptoms.includes('nausea') ||
      symptoms.includes('weakness') ||
      symptoms.length >= 3 ||
      (symptoms.includes('dizziness') && symptoms.includes('heavy_sweat'));

    if (hasSevereGeneral) {
      return {
        level: 'warning' as const,
        label: '경고 — 즉시 훈련 중단 및 의무요원 확인 필요',
        summary:
          '열탈진 또는 진행 중인 온열질환 의심 증상이 확인되었습니다. 무리해서 훈련을 계속하지 말고 의무요원의 평가를 받으세요.',
        actions: [
          '즉시 훈련을 중단하고 그늘이나 시원한 실내에서 휴식하세요.',
          '옷과 장비를 느슨하게 풀고 시원한 물수건·바람으로 체온을 식히세요.',
          '의식이 명확하고 구토가 심하지 않다면 시원한 물 또는 이온음료를 천천히 마시세요.',
          '증상이 호전되지 않거나 구토가 반복되면 즉시 의무요원·의료진에게 알리고 이송 여부를 확인하세요.',
        ],
      };
    }

    if (
      symptoms.length > 0 ||
      hydration !== 'good' ||
      fatigue === 'high' ||
      (fatigue === 'mid' && heatExposure)
    ) {
      return {
        level: 'caution' as const,
        label: '주의 — 휴식 및 수분 보충 권장',
        summary:
          '초기 피로·수분 부족 또는 경미한 불편감이 확인되었습니다. 증상이 심해지기 전에 휴식과 수분 보충을 선제적으로 시행하세요.',
        actions: [
          '잠시 그늘에서 휴식하며 전투복 단추와 장구류를 풀어 열을 식히세요.',
          '갈증이 없어도 시원한 물을 소량씩 규칙적으로 섭취하세요.',
          '근육경련이 있다면 시원한 곳에서 수분·염분을 보충하고 가볍게 스트레칭하세요.',
          '두통·어지러움·메스꺼움이 나타나거나 심해지면 즉시 훈련을 멈추고 의무요원에게 보고하세요.',
        ],
      };
    }

    return {
      level: 'normal' as const,
      label: '양호 — 예방수칙 유지',
      summary:
        '현재 선택된 이상 증상은 없으나, 고온 야외훈련 중에는 상태가 빠르게 변할 수 있으므로 예방수칙을 계속 지켜야 합니다.',
      actions: [
        '갈증을 느끼기 전에 물을 자주 나눠 마시세요.',
        '폭염 시 낮 12~17시 무리한 야외활동을 줄이고 규칙적으로 그늘에서 쉬세요.',
        '전우(버디)와 서로의 안색·발한·말투 변화를 수시로 확인하세요.',
      ],
    };
  }, [redFlags, symptoms, hydration, fatigue, heatExposure]);

  const handleEvaluate = () => {
    setShowResult(true);
    const now = new Date();
    const stamp = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    onSaveCheck({
      checkedAt: stamp,
      riskLevel: evaluation.level,
      riskLabel: evaluation.label.split(' — ')[0],
    });
  };

  const handleResetCheck = () => {
    setRedFlags([]);
    setSymptoms([]);
    setHydration('good');
    setFatigue('low');
    setHeatExposure(false);
    setShowResult(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">
          온열질환 예방 및 응급대응
        </h1>
        <p className="text-sm text-khaki-700">
          야외훈련 전후 신체 상태를 점검하고, 열사병 의심 시 즉시 냉각과 신고 절차를 실행합니다.
        </p>
      </div>

      {/* Sub-navigation Segmented Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-khaki-100 rounded-2xl max-w-xl" role="tablist" aria-label="온열질환 메뉴">
        {(
          [
            { id: 'checker', label: '위험도 자가점검' },
            { id: 'emergency', label: '온열 응급대처' },
            { id: 'prevention', label: '예방 행동수칙' },
          ] as { id: HeatSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-2 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap min-h-[44px] ${
              activeTab === tab.id
                ? tab.id === 'emergency'
                  ? 'bg-alert-red text-white shadow-sm'
                  : 'bg-white text-olive-950 shadow-sm'
                : 'text-khaki-700 hover:text-olive-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Self-Check */}
      {activeTab === 'checker' && (
        <div className="space-y-5">
          {/* Non-diagnostic disclaimer */}
          <div className="bg-olive-50 border border-khaki-200 rounded-2xl p-4 text-xs sm:text-sm text-olive-900 leading-relaxed">
            <strong>안내:</strong> 본 자가점검은 공식 예방 지침에 따른 주의 신호 확인용이며 <strong>의학적 진단이 아닙니다.</strong> 위험 증상이 있으면 점검 결과와 관계없이 즉시 훈련을 중단하고 의무요원·의료진에게 도움을 요청하세요.
          </div>

          {/* Section A: Critical Red Flags */}
          <section className="bg-alert-red-bg border border-red-200 rounded-2xl p-5 space-y-3">
            <div>
              <h2 className="text-base font-bold text-alert-red-dark flex items-center gap-1.5">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                <span>1단계. 즉시 신고가 필요한 위험 신호 (열사병 의심)</span>
              </h2>
              <p className="text-xs text-red-900/80 mt-0.5">
                하나라도 해당되면 즉시 훈련을 중단하고 119·의무요원에게 도움을 요청하세요.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RED_FLAG_SYMPTOMS.map((item) => {
                const selected = redFlags.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(redFlags, item.id, setRedFlags)}
                    aria-pressed={selected}
                    className={`min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm font-semibold flex items-center gap-3 transition-colors ${
                      selected
                        ? 'bg-alert-red text-white border-alert-red-dark'
                        : 'bg-white text-red-950 border-red-200 hover:border-alert-red'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        selected ? 'bg-white text-alert-red border-white' : 'border-red-300 bg-white'
                      }`}
                    >
                      {selected && <CheckCircle2 className="w-4 h-4" />}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section B: General Symptoms */}
          <section className="bg-white border border-khaki-200 rounded-2xl p-5 space-y-3">
            <div>
              <h2 className="text-base font-bold text-olive-950">
                2단계. 현재 신체 상태 및 증상 체크
              </h2>
              <p className="text-xs text-khaki-700 mt-0.5">해당하는 증상을 모두 선택하세요.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {GENERAL_SYMPTOMS.map((item) => {
                const selected = symptoms.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(symptoms, item.id, setSymptoms)}
                    aria-pressed={selected}
                    className={`min-h-[50px] px-4 py-2.5 rounded-xl border text-left text-sm font-medium flex items-center gap-3 transition-colors ${
                      selected
                        ? 'bg-olive-800 text-white border-olive-900'
                        : 'bg-white text-olive-900 border-khaki-200 hover:border-olive-600'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        selected ? 'bg-white text-olive-800 border-white' : 'border-khaki-200 bg-olive-50'
                      }`}
                    >
                      {selected && <CheckCircle2 className="w-4 h-4" />}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section C & D: Hydration, Fatigue, Exposure */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-khaki-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-olive-950">3단계. 최근 수분 섭취 여부</h2>
              <p className="text-xs text-khaki-700">최근 1시간 이내에 물이나 이온음료를 마셨나요?</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'good', label: '충분히 마심' },
                    { id: 'low', label: '조금 부족' },
                    { id: 'none', label: '거의 안 마심' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setHydration(opt.id);
                      setShowResult(false);
                    }}
                    className={`min-h-[46px] px-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                      hydration === opt.id
                        ? 'bg-olive-800 text-white border-olive-900'
                        : 'bg-white text-olive-900 border-khaki-200 hover:border-olive-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-khaki-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-olive-950">4단계. 피로도 및 노출 환경</h2>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'low', label: '피로 양호' },
                    { id: 'mid', label: '보통 피로' },
                    { id: 'high', label: '심한 피로' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setFatigue(opt.id);
                      setShowResult(false);
                    }}
                    className={`min-h-[46px] px-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                      fatigue === opt.id
                        ? 'bg-olive-800 text-white border-olive-900'
                        : 'bg-white text-olive-900 border-khaki-200 hover:border-olive-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHeatExposure((prev) => !prev);
                  setShowResult(false);
                }}
                aria-pressed={heatExposure}
                className={`w-full min-h-[44px] px-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center gap-2.5 transition-colors ${
                  heatExposure
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-olive-50 border-khaki-200 text-olive-900'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    heatExposure ? 'bg-alert-amber border-alert-amber text-white' : 'bg-white border-khaki-500'
                  }`}
                >
                  {heatExposure && <CheckCircle2 className="w-3.5 h-3.5" />}
                </span>
                <span>고온·직사광선 야외훈련 또는 무거운 장구류 착용 중</span>
              </button>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEvaluate}
              className="flex-1 min-w-[200px] h-14 rounded-2xl bg-olive-800 hover:bg-olive-900 text-white font-bold text-base transition-colors"
            >
              자가점검 결과 및 주의사항 확인
            </button>
            <button
              type="button"
              onClick={handleResetCheck}
              className="h-14 px-5 rounded-2xl bg-white border border-khaki-200 hover:bg-olive-50 text-olive-900 text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>초기화</span>
            </button>
          </div>

          {/* Result Panel */}
          {(showResult || redFlags.length > 0) && (
            <section
              className={`rounded-3xl border-2 p-5 sm:p-7 space-y-4 ${
                evaluation.level === 'critical'
                  ? 'bg-alert-red-bg border-alert-red'
                  : evaluation.level === 'warning'
                  ? 'bg-amber-50 border-amber-500'
                  : evaluation.level === 'caution'
                  ? 'bg-olive-50 border-olive-600'
                  : 'bg-white border-olive-600'
              }`}
              role="status"
              aria-live="polite"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-khaki-700">
                  자가점검 결과 안내 (의학적 진단 아님)
                </p>
                <h3
                  className={`text-xl sm:text-2xl font-bold ${
                    evaluation.level === 'critical'
                      ? 'text-alert-red-dark'
                      : evaluation.level === 'warning'
                      ? 'text-amber-900'
                      : 'text-olive-950'
                  }`}
                >
                  {evaluation.label}
                </h3>
                <p className="text-sm text-olive-950 leading-relaxed">{evaluation.summary}</p>
              </div>

              <ul className="space-y-2 text-sm text-olive-950">
                {evaluation.actions.map((act, i) => (
                  <li key={i} className="flex items-start gap-2.5 bg-white/80 rounded-xl p-3 border border-black/5">
                    <span className="font-mono font-bold text-olive-900 shrink-0 tabular-nums">
                      {i + 1}.
                    </span>
                    <span className="leading-relaxed">{act}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {evaluation.level === 'critical' && (
                  <a
                    href="tel:119"
                    className="h-12 px-5 rounded-xl bg-alert-red hover:bg-alert-red-dark text-white font-bold text-sm inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span className="tabular-nums">119 즉시 신고</span>
                  </a>
                )}
                {(evaluation.level === 'critical' || evaluation.level === 'warning') && (
                  <button
                    type="button"
                    onClick={() => onTabChange('emergency')}
                    className="h-12 px-5 rounded-xl bg-olive-800 hover:bg-olive-900 text-white font-semibold text-sm inline-flex items-center gap-1.5"
                  >
                    <span>온열질환 응급대처 화면 열기</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: Dedicated Heat Illness Emergency Response Screen */}
      {activeTab === 'emergency' && (
        <div className="space-y-6">
          {/* Life-Threat Banner for Heatstroke */}
          <section className="bg-alert-red text-white rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-white/90">
                  생명을 위협하는 최상급 응급상황
                </p>
                <h2 className="text-xl sm:text-2xl font-bold leading-snug">
                  열사병 의심 시: 즉시 119 신고 + 전신 냉각
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  체온 40℃ 초과, 의식 저하·헛소리·경련, 뜨겁고 건조한 피부(운동성은 땀이 날 수 있음)가 보이면 망설이지 말고 즉시 응급의료 지원을 요청하세요.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:119"
                className="h-14 rounded-2xl bg-white text-alert-red-dark hover:bg-red-50 font-bold text-base flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span className="tabular-nums">119 응급신고 연결</span>
              </a>
              <div className="h-14 rounded-2xl bg-white/15 border border-white/30 text-white font-semibold text-sm flex items-center justify-center px-4 text-center">
                부대 의무요원 · 당직사관 동시 호출
              </div>
            </div>
          </section>

          {/* Rapid Cooling Protocol Steps */}
          <section className="bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-olive-950">
              온열질환 신속 대응 4단계
            </h3>
            <ol className="space-y-3">
              {[
                {
                  n: '1',
                  title: '훈련 즉시 중단 · 시원한 장소로 이동',
                  desc: '직사광선을 피해 그늘 또는 에어컨이 가동되는 실내로 환자를 신속히 옮겨 눕힙니다.',
                },
                {
                  n: '2',
                  title: '옷과 장구류를 느슨하게 풀기',
                  desc: '전투복 단추, 벨트, 방탄조끼·배낭 등을 풀어 열이 빠져나가도록 합니다.',
                },
                {
                  n: '3',
                  title: '몸에 시원한 물 적시기 + 바람 쐬기',
                  desc: '피부에 시원한 물을 뿌리거나 젖은 수건으로 닦고 부채·선풍기로 증발 냉각을 시행합니다.',
                },
                {
                  n: '4',
                  title: '목 · 겨드랑이 · 사타구니 집중 냉각',
                  desc: '얼음주머니나 찬 물수건을 큰 혈관이 지나는 부위에 대어 중심 체온을 빠르게 낮춥니다.',
                },
              ].map((s) => (
                <li
                  key={s.n}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-olive-50 border border-khaki-200"
                >
                  <span className="font-mono text-lg font-bold w-10 h-10 rounded-xl bg-olive-800 text-white flex items-center justify-center shrink-0 tabular-nums">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-base font-bold text-olive-950">{s.title}</p>
                    <p className="text-sm text-khaki-700 mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Consciousness-State Interactive Branch */}
          <section className="bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7 space-y-4">
            <h3 className="text-lg font-bold text-olive-950">
              의식 상태 확인 — 수분 섭취 가능 여부
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConsciousness('impaired')}
                aria-pressed={consciousness === 'impaired'}
                className={`min-h-[52px] rounded-2xl border-2 text-sm sm:text-base font-bold transition-colors ${
                  consciousness === 'impaired'
                    ? 'bg-alert-red text-white border-alert-red-dark'
                    : 'bg-white text-olive-900 border-khaki-200 hover:border-alert-red'
                }`}
              >
                의식 저하 · 없음
              </button>
              <button
                type="button"
                onClick={() => setConsciousness('clear')}
                aria-pressed={consciousness === 'clear'}
                className={`min-h-[52px] rounded-2xl border-2 text-sm sm:text-base font-bold transition-colors ${
                  consciousness === 'clear'
                    ? 'bg-olive-800 text-white border-olive-950'
                    : 'bg-white text-olive-900 border-khaki-200 hover:border-olive-700'
                }`}
              >
                의식 뚜렷함
              </button>
            </div>

            {consciousness === 'impaired' ? (
              <div className="bg-alert-red-bg border border-red-200 rounded-2xl p-5 space-y-2">
                <p className="text-base font-bold text-alert-red-dark flex items-center gap-2">
                  <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>절대 물이나 음료를 먹이지 마세요!</span>
                </p>
                <p className="text-sm text-red-950 leading-relaxed">
                  의식이 흐리거나 없는 환자에게 음료를 주면 기도가 막히거나 폐로 흡인되어 질식 위험이 매우 큽니다. 즉시 119 신고와 냉각을 유지하고, 정상 호흡이 없으면 심폐소생술(CPR)을 시작하세요. 구토 시 고개를 옆으로 돌려 기도를 보호합니다.
                </p>
              </div>
            ) : (
              <div className="bg-olive-50 border border-olive-600/30 rounded-2xl p-5 space-y-2">
                <p className="text-base font-bold text-olive-950 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-olive-800 shrink-0" aria-hidden="true" />
                  <span>시원한 물 또는 이온음료를 천천히 보충하세요.</span>
                </p>
                <p className="text-sm text-olive-900 leading-relaxed">
                  대화가 명확하고 스스로 삼킬 수 있을 때만 소량씩 천천히 마시게 합니다. 섭취 중 메스꺼움·구토가 심하거나 의식이 다시 처지면 즉시 중단하고 의무요원·119에 도움을 요청하세요.
                </p>
              </div>
            )}
          </section>

          <VisualDiagram type="cooling_points" />

          {/* Official Heat Illness Comparison Table */}
          <section className="bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7 space-y-4">
            <h3 className="text-lg font-bold text-olive-950">
              온열질환 종류별 증상 비교 (질병관리청 기준)
            </h3>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-khaki-200 text-xs text-khaki-700">
                    <th className="py-2.5 pr-3 font-semibold">구분</th>
                    <th className="py-2.5 pr-3 font-semibold">위험도</th>
                    <th className="py-2.5 pr-3 font-semibold">체온</th>
                    <th className="py-2.5 pr-3 font-semibold">피부 · 발한</th>
                    <th className="py-2.5 pr-3 font-semibold">주요 증상</th>
                    <th className="py-2.5 font-semibold">초기 조치</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-khaki-100">
                  {HEAT_COMPARISON_TABLE.map((row) => (
                    <tr key={row.type} className={row.type === '열사병' ? 'bg-alert-red-bg/50' : ''}>
                      <td className={`py-3 pr-3 font-bold whitespace-nowrap ${row.type === '열사병' ? 'text-alert-red-dark' : 'text-olive-950'}`}>
                        {row.type}
                      </td>
                      <td className="py-3 pr-3 text-xs font-semibold whitespace-nowrap text-olive-900">{row.severity}</td>
                      <td className="py-3 pr-3 text-xs tabular-nums whitespace-nowrap">{row.bodyTemp}</td>
                      <td className="py-3 pr-3 text-xs text-khaki-700">{row.skinAndSweat}</td>
                      <td className="py-3 pr-3 text-xs text-olive-900">{row.keySymptoms}</td>
                      <td className="py-3 text-xs text-olive-900">{row.immediateAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ReferenceStrip sourceIds={['kdca-heat-2025', 'kdca-health-portal']} onOpenAll={onOpenReferences} />
        </div>
      )}

      {/* TAB 3: Prevention Rules */}
      {activeTab === 'prevention' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-khaki-200 bg-olive-100 min-h-[220px]">
              {!imgErr ? (
                <img
                  src={HERO_MEDIA.heatPrevention}
                  alt="그늘막 아래 식수통과 냉각 수건이 비치된 야외 휴식소"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-olive-800">
                  <ThermometerSun className="w-10 h-10 mb-2" />
                  <p className="text-sm font-bold">물 · 그늘 · 휴식</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7 space-y-4">
              <h2 className="text-xl font-bold text-olive-950">
                야외훈련 온열질환 예방 핵심 수칙
              </h2>
              <ul className="space-y-3 text-sm text-olive-900 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="font-mono font-bold text-olive-800 tabular-nums mt-0.5">01</span>
                  <div>
                    <strong className="block text-olive-950">물 자주 마시기</strong>
                    <span>갈증을 느끼지 않아도 훈련 전·중·후 규칙적으로 물을 마십니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono font-bold text-olive-800 tabular-nums mt-0.5">02</span>
                  <div>
                    <strong className="block text-olive-950">시원하게 지내기</strong>
                    <span>휴식 시 그늘이나 냉방 공간으로 이동하고 챙이 있는 모자, 헐렁한 옷 등을 활용합니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono font-bold text-olive-800 tabular-nums mt-0.5">03</span>
                  <div>
                    <strong className="block text-olive-950">더운 시간대 휴식하기</strong>
                    <span>폭염 특보 시 가장 무더운 낮 12시~17시에는 야외 활동·훈련을 자제하고 충분한 휴식을 취합니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono font-bold text-olive-800 tabular-nums mt-0.5">04</span>
                  <div>
                    <strong className="block text-olive-950">전우(버디) 상태 상호 확인</strong>
                    <span>어지러움·메스꺼움·헛소리·비틀거림이 보이는 전우가 있으면 즉시 멈추고 보고합니다.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <VisualDiagram type="hydration_plan" />
          <VisualDiagram type="cooling_points" />
          <ReferenceStrip sourceIds={['kdca-heat-2025']} onOpenAll={onOpenReferences} />
        </div>
      )}
    </div>
  );
};
