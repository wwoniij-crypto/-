import { ReferenceItem } from '../types/app';

export const OFFICIAL_REFERENCES: ReferenceItem[] = [
  {
    id: 'kdca-heat-2025',
    title: '온열질환 예방 건강수칙 및 응급조치 안내',
    organization: '질병관리청 (KDCA)',
    year: '2025',
    scope: '온열질환(열사병·열탈진·열경련·열실신) 증상, 냉각 응급조치, 3대 예방수칙',
    url: 'https://www.kdca.go.kr/',
    note: '질병관리청 누리집 정책정보·건강정보 온열질환 예방 자료 및 폭염 대비 건강수칙',
  },
  {
    id: 'kacpr-cpr-2025',
    title: '2025년 한국 심폐소생술 가이드라인',
    organization: '질병관리청 · 대한심폐소생협회 (KACPR)',
    year: '2025 (2026 배포)',
    scope: '생존 사슬 개편, 성인 가슴압박(분당 100~120회, 약 5cm, 30:2), AED 적용 및 응급처치 신설',
    url: 'https://www.kacpr.org/',
    note: '2025년 12월 공개 및 2026년 1월 최종 편찬·배포된 최신 한국 표준 지침',
  },
  {
    id: 'kdca-health-portal',
    title: '국가건강정보포털 — 온열질환·저체온증·화상·실신',
    organization: '질병관리청 국가건강정보포털',
    year: '2025',
    scope: '저체온증 정의(35℃ 미만) 및 재가온 원칙, 열실신·일광화상 초기 대응',
    url: 'https://health.kdca.go.kr/',
  },
  {
    id: 'mohw-egen',
    title: '응급의료포털 E-Gen — 상황별 응급처치 요령',
    organization: '보건복지부 · 국립중앙의료원 중앙응급의료센터',
    year: '2025',
    scope: '실신 및 의식저하 회복자세, 출혈 직접압박, 화상·저체온증 표준 응급처치',
    url: 'https://www.e-gen.or.kr/',
  },
  {
    id: 'nfa-firstaid',
    title: '생활응급처치 및 119 신고·대응 요령',
    organization: '소방청 (NFA)',
    year: '2025',
    scope: '출혈·화상·골절 부목고정·염좌(RICE 원칙)·119 응급신고 안내',
    url: 'https://www.nfa.go.kr/',
  },
];

export const MILITARY_VERIFICATION_NOTICE =
  '각 군·부대별 내부 의무실 직통 전화번호, 부대별 의무지원 체계, 야외훈련 기상단계별(온도지수·WBGT) 세부 훈련 통제 기준 및 세부 보고 서식은 보안 및 부대별 규정 차이로 본 웹앱에 임의로 기재하지 않았습니다. 해당 항목은 소속 부대 최신 훈령·안전관리 지침을 통한 공식 근거자료 확인 필요 상태입니다.';

export const MEDICAL_DISCLAIMER =
  '본 서비스는 공식 국가기관 및 전문학회 자료를 정리한 응급처치·예방 교육 보조 도구이며, 실제 의료진의 의학적 진단·처방·치료를 대체하지 않습니다. 인공지능이 독자적으로 진단하거나 치료를 결정하지 않으며, 의식 저하·고열·심한 통증·대출혈 등 위험 증상이 있는 경우 즉시 훈련을 중단하고 119 또는 소속 부대 의무요원·의료진에게 도움을 요청해야 합니다.';

export function getReferenceById(id: string): ReferenceItem | undefined {
  return OFFICIAL_REFERENCES.find((ref) => ref.id === id);
}
