import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface ProjectInfoViewProps {
  onBack: () => void;
}

const SECTIONS = [
  {
    number: '01',
    title: '서비스 개발 배경과 문제 정의',
    content: [
      '군 장병은 야외훈련, 행군, 작업, 혹서기·혹한기 환경 노출 등으로 온열질환, 저체온증, 출혈, 화상, 골절, 실신, 심정지 등 다양한 응급상황 위험에 상시 노출됩니다.',
      '기존 응급처치 정보는 텍스트 위주로 길고 흩어져 있어 긴박한 현장에서 즉각적인 행동 순서를 찾기 어렵고, 군부대 특수성(의무요원·지휘체계 동시 보고, 통신 음영 지역 가능성)을 충분히 반영하지 못하는 한계가 있습니다.',
    ],
  },
  {
    number: '02',
    title: '주요 대상자의 요구 및 문제점',
    content: [
      '야외훈련 및 일상생활에 참여하는 군 장병은 스마트폰으로 한 손에서 빠르게 실행할 수 있는 직관적인 화면과 큰 글씨·큰 버튼을 필요로 합니다.',
      '복잡한 의학 설명보다 번호가 매겨진 즉시 행동 순서, 절대 해서는 안 되는 행동, 그리고 119와 부대 의무요원에게 도움을 요청해야 하는 명확한 기준이 요구됩니다.',
      '또한 회원가입이나 개인정보 입력 없이 즉시 접근 가능하고, 네트워크가 불안정한 야외 환경에서도 핵심 자료를 열람할 수 있어야 합니다.',
    ],
  },
  {
    number: '03',
    title: '서비스의 핵심 기능과 차별성',
    content: [
      '응급상황 발생 버튼 기반 즉시 대응 화면: 119 바로 신고, 신고 필수 전달 4항목, 군 의무요원·지휘체계 동시 요청 안내, 최응급 상황 원터치 연결을 제공합니다.',
      '7개 주요 응급상황 단계별 가이드: 증상, 위험성, 체크 가능한 큰 번호 처치 순서, 금지 행동, 의무요원 호출·이송 기준, 공식 출처 링크를 통합 제공하며 심정지 가이드에는 2025년 지침(분당 100~120회) 기반 110 BPM 리듬 도우미를 내장했습니다.',
      '비진단형 온열질환 자가점검 및 전용 응급대응 화면: AI가 임의로 진단하지 않고 공식 지침 기준의 규칙 기반으로 위험 신호를 구분하며, 열사병 의심 시 생명 위협 경고와 의식 상태별(명료/저하) 수분 섭취 분기 가이드를 제공합니다.',
      '건강교육 카드뉴스(도해 포함) · 14문항 지식 확인 퀴즈(오답 복습·재도전) · PWA 오프라인 캐싱을 한 앱에 통합했습니다.',
    ],
  },
  {
    number: '04',
    title: '사용한 AI 개발 도구',
    content: [
      'Google AI Studio Build 환경에서 React 19, TypeScript, Tailwind CSS v4, Vite, vite-plugin-pwa(Workbox 오프라인 캐싱)를 사용해 모바일 우선 반응형 웹앱 프로토타입을 설계·구현했습니다.',
      '질병관리청, 대한심폐소생협회(2025년 한국 심폐소생술 가이드라인), 소방청, 보건복지부 중앙응급의료센터(E-Gen) 공식 자료를 웹 검색으로 교차 검증하여 의학적 정확성을 확보했습니다.',
    ],
  },
  {
    number: '05',
    title: '핵심 프롬프트',
    content: [
      '“군 장병을 대상으로 훈련 및 일상생활에서 발생할 수 있는 응급상황을 예방하고 올바른 초기 대처를 돕는 모바일 기반 통합 건강관리 웹앱을 제작해 줘.”',
      '“온열질환·저체온증·출혈·화상·염좌·골절·실신·심정지 7개 가이드, 온열질환 위험도 자가점검, 전용 응급대응 화면, 응급상황 발생 신속 대응 버튼, 카드뉴스 건강교육, 지식 확인 퀴즈를 실제 작동하게 구현하고 모든 정보에 공식 발행기관·연도·원문 링크를 표시해 줘.”',
      '“AI가 독자적으로 진단하지 않도록 하고, 확인 불가한 군 내부 규정은 ‘공식 근거자료 확인 필요’로 명시하며 오프라인 환경에서도 작동하도록 구성해 줘.”',
    ],
  },
  {
    number: '06',
    title: '개발 과정에서 수정하고 개선한 사항',
    content: [
      '초기 단순 텍스트 정보 나열 방식에서 현장 긴급성을 높이기 위해 ‘응급상황 발생’ 버튼을 상단과 홈 첫 화면에 배치하고, 처치 단계마다 체크 가능한 큰 번호 UI를 적용했습니다.',
      '최신 「2025년 한국 심폐소생술 가이드라인」(2025년 12월 공개, 2026년 1월 배포)을 반영하여 통합 생존 사슬 5단계(재활 및 회복 추가)와 여성 환자 AED 패드 부착 지침을 업데이트했습니다.',
      '부대별 내부 의무실 직통번호나 온도지수별 세부 훈련 통제 기준처럼 공식 원문을 단정하기 어려운 항목은 임의 작성하지 않고 ‘공식 근거자료 확인 필요’로 명확히 표기했습니다.',
      '스마트폰 한 손 조작(하단 탭 내비게이션, 최소 44px 터치 영역)과 데스크톱 다단 레이아웃을 동시에 지원하도록 반응형 구조를 다듬고, 네트워크 불안정 환경을 위한 PWA 오프라인 캐싱을 적용했습니다.',
    ],
  },
  {
    number: '07',
    title: '실제 활용 가능성과 기대효과',
    content: [
      '별도 앱스토어 심사나 회원가입 없이 스마트폰 브라우저에서 홈 화면에 추가하여 평시에는 건강교육·퀴즈·수분 기록 도구로, 응급 시에는 오프라인 처치 보조 도구로 즉시 활용할 수 있습니다.',
      '초기 골든타임에 흔히 발생하는 잘못된 대처(의식 없는 환자에게 물 먹이기, 화상 얼음 직접 접촉, 젖은 거즈 떼어내기, 저체온증 사지 마사지 등)를 줄여 장병 안전사고 예방과 응급 대응 역량 향상에 기여할 수 있습니다.',
    ],
  },
];

export const ProjectInfoView: React.FC<ProjectInfoViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-6">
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
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">프로젝트 개발 정리</h1>
          <p className="text-xs sm:text-sm text-khaki-700">
            군 장병 응급처치 및 온열질환 예방 통합 건강관리 서비스 설계·개발 요약
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {SECTIONS.map((sec) => (
          <section
            key={sec.number}
            className="bg-white border border-khaki-200 rounded-2xl p-5 sm:p-6 space-y-3"
          >
            <h2 className="text-base sm:text-lg font-bold text-olive-950 flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-olive-700 tabular-nums">
                {sec.number}.
              </span>
              <span>{sec.title}</span>
            </h2>
            <ul className="space-y-2 text-sm text-olive-900 leading-relaxed list-disc list-inside">
              {sec.content.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
