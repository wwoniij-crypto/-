import { EducationTopic } from '../types/app';

export interface HeatComparisonRow {
  type: string;
  severity: string;
  bodyTemp: string;
  skinAndSweat: string;
  keySymptoms: string;
  immediateAction: string;
}

export const HEAT_COMPARISON_TABLE: HeatComparisonRow[] = [
  {
    type: '열사병',
    severity: '생명 위협 (최응급)',
    bodyTemp: '40℃ 초과',
    skinAndSweat: '뜨겁고 건조함 (운동성은 땀 가능)',
    keySymptoms: '의식 저하, 헛소리, 경련, 발작, 혼수, 심한 두통',
    immediateAction: '즉시 119 신고 + 의무요원 호출 + 전신 신속 냉각 (음료 금지)',
  },
  {
    type: '열탈진 (일사병)',
    severity: '높음 (즉시 중단)',
    bodyTemp: '40℃ 이하 (대개 정상~상승)',
    skinAndSweat: '차고 축축함 · 과도한 발한 · 창백',
    keySymptoms: '극심한 무력감·피로, 어지러움, 메스꺼움, 구토, 근육경련',
    immediateAction: '그늘 이동 + 옷 느슨하게 + 냉각 + 의식 명확 시 수분·이온음료 보충',
  },
  {
    type: '열경련',
    severity: '주의',
    bodyTemp: '정상~경미 상승',
    skinAndSweat: '땀을 많이 흘림',
    keySymptoms: '팔·다리·복부 등의 갑작스럽고 심한 근육경련',
    immediateAction: '시원한 곳에서 휴식 + 수분/염분 보충 + 경련 부위 가볍게 스트레칭',
  },
  {
    type: '열실신',
    severity: '주의~높음',
    bodyTemp: '정상~경미 상승',
    skinAndSweat: '창백·식은땀',
    keySymptoms: '오래 서 있다가 갑작스러운 어지러움, 일시적 의식 소실',
    immediateAction: '평평히 눕히고 다리를 머리보다 높이기 + 회복 후 수분 보충',
  },
];

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: 'pre-training',
    number: '01',
    title: '훈련 전 건강 상태 점검',
    subtitle: '출발 전 3분 자가 확인으로 훈련 중 사고를 예방합니다.',
    diagram: 'hydration_plan',
    sourceIds: ['kdca-heat-2025'],
    cards: [
      {
        heading: '전날 컨디션 점검',
        keyMessage: '수면 부족·발열·설사·구토가 있다면 훈련 전 반드시 보고하세요.',
        points: [
          '수면 시간이 지나치게 부족하거나 심한 피로가 누적되었는지 확인합니다.',
          '감기, 발열, 설사 등 탈수를 유발할 수 있는 질환 여부를 살핍니다.',
          '전날 과음이나 카페인 과다 섭취는 체온 조절과 수분 균형을 방해합니다.',
        ],
      },
      {
        heading: '복장 및 개인 장비 확인',
        keyMessage: '계절과 훈련 강도에 맞게 통기성과 보온을 준비합니다.',
        points: [
          '하절기에는 밝고 헐렁한 복장 및 챙이 있는 모자 등 직사광선 차단 수단을 준비합니다.',
          '개인 수통·보냉병과 여벌의 마른 양말·속옷을 점검합니다.',
          '복용 중인 약물이 있다면 의무요원과 훈련 참여 주의사항을 사전 확인합니다.',
        ],
      },
    ],
  },
  {
    id: 'hydration-rest',
    number: '02',
    title: '적절한 수분 섭취 및 휴식',
    subtitle: '갈증을 느끼기 전에 미리, 규칙적으로 나눠 마십니다.',
    diagram: 'hydration_plan',
    sourceIds: ['kdca-heat-2025'],
    cards: [
      {
        heading: '물 자주 마시기 원칙',
        keyMessage: '갈증은 이미 몸에 수분이 부족하다는 신호입니다.',
        points: [
          '갈증을 느끼지 않아도 훈련 전·중·후 규칙적으로 물을 마십니다.',
          '한꺼번에 많은 양을 급하게 마시기보다 소량씩 자주 나눠 섭취합니다.',
          '땀을 많이 흘리는 장시간 야외훈련에서는 수분과 전해질을 함께 보충합니다.',
        ],
        caution: '신장질환 등 의학적으로 수분 섭취가 제한된 경우는 의료진 상담 기준을 따릅니다.',
      },
      {
        heading: '규칙적 휴식과 냉각',
        keyMessage: '더운 시간대에는 활동을 조정하고 그늘에서 열을 식힙니다.',
        points: [
          '폭염 특보 시 가장 무더운 낮 시간대(12시~17시)에는 야외 활동과 과도한 훈련을 줄입니다.',
          '휴식 시 전투복·장비를 느슨하게 풀어 체열이 빠져나가게 합니다.',
          '부대별 온도지수·기상단계별 세부 휴식 기준은 소속 부대 지침을 따릅니다. (공식 근거자료 확인 필요)',
        ],
      },
    ],
  },
  {
    id: 'heat-rules',
    number: '03',
    title: '온열질환 예방수칙 & 냉각 포인트',
    subtitle: '물·그늘·휴식 3대 수칙과 급속 냉각 부위를 기억하세요.',
    diagram: 'cooling_points',
    sourceIds: ['kdca-heat-2025', 'kdca-health-portal'],
    cards: [
      {
        heading: '온열질환 3대 기본 건강수칙',
        keyMessage: '물 자주 마시기 · 시원하게 지내기 · 더운 시간대 휴식하기',
        points: [
          '물: 갈증이 없어도 규칙적으로 수분을 보충합니다.',
          '그늘·시원함: 그늘이나 냉방 공간에서 열기를 식히고 모자·밝은 옷을 활용합니다.',
          '휴식: 가장 무더운 낮 12~17시 무리한 야외훈련을 자제하고 충분히 쉽니다.',
        ],
      },
      {
        heading: '응급 냉각 3대 혈관 부위',
        keyMessage: '얼음주머니는 목 · 겨드랑이 · 사타구니(서혜부)에 댑니다.',
        points: [
          '큰 혈관이 지나가는 목 양옆, 겨드랑이 밑, 사타구니에 적용하면 체온을 빠르게 낮출 수 있습니다.',
          '몸에 시원한 물을 적신 뒤 부채질·선풍기 바람을 쐬어 증발 냉각을 함께 시행합니다.',
          '의식이 흐린 환자에게는 절대 물이나 음료를 마시게 하지 않습니다.',
        ],
      },
    ],
  },
  {
    id: 'firstaid-basics',
    number: '04',
    title: '응급처치 기본 원칙 & 생존 사슬',
    subtitle: '2025년 한국 심폐소생술 가이드라인의 통합 생존 사슬을 익힙니다.',
    diagram: 'survival_chain',
    sourceIds: ['kacpr-cpr-2025', 'mohw-egen'],
    cards: [
      {
        heading: '현장 기본 3단계',
        keyMessage: '현장 안전 확인(Check) → 119·의무요원 요청(Call) → 초기 처치(Care)',
        points: [
          '환자에게 접근하기 전에 차량·화재·전기·낙석 등 2차 사고 위험을 먼저 살핍니다.',
          '반응을 확인하고 위험 상황이면 주변인을 정확히 지목해 신고와 장비(AED 등)를 요청합니다.',
          '의식이 없는 환자에게는 물·약·음식을 입으로 주지 않는 것이 모든 응급처치의 대원칙입니다.',
        ],
      },
      {
        heading: '2025년 한국 생존 사슬 주요 변화',
        keyMessage: '복잡했던 구분을 통합하고 회복을 위한 재활 단계를 공식 반영했습니다.',
        points: [
          '1단계: 조기 인지 및 신고 → 2단계: 신속한 심폐소생술',
          '3단계: 조기 제세동(AED) → 4단계: 전문소생술 및 소생 후 치료 → 5단계: 재활 및 회복',
          '성인 가슴압박 기준은 분당 100~120회, 깊이 약 5cm(6cm 초과 주의), 30:2를 유지합니다.',
        ],
      },
    ],
  },
  {
    id: 'warning-signs',
    number: '05',
    title: '훈련 중 건강 이상 증상 확인',
    subtitle: '작은 이상 신호를 놓치지 말고 서로(버디)의 상태를 살핍니다.',
    diagram: 'cpr_chest',
    sourceIds: ['kdca-heat-2025', 'mohw-egen'],
    cards: [
      {
        heading: '즉시 훈련 중단이 필요한 신호',
        keyMessage: '어지러움, 메스꺼움, 구토, 시야 흐림, 심한 근육경련이 오면 멈추세요.',
        points: [
          '평소와 달리 걸음이 비틀거리거나 말투가 어눌해지는 전우를 즉시 제지합니다.',
          '식은땀이 비 오듯 흐르다가 오히려 땀이 멈추고 피부가 뜨거워지면 열사병 경고 신호입니다.',
          '가슴 통증, 숨참, 갑작스러운 한쪽 팔다리 힘 빠짐은 즉시 119 신고 대상입니다.',
        ],
      },
      {
        heading: '염좌·출혈의 빠른 기억법',
        keyMessage: '염좌는 RICE, 출혈은 직접 압박, 화상은 흐르는 물 10~20분.',
        points: [
          'RICE 원칙: 안정(Rest) · 냉찜질(Ice) · 압박(Compression) · 거상(Elevation).',
          '출혈은 깨끗한 거즈로 직접 강하게 누르고, 젖어도 떼지 말고 위에 덧댑니다.',
          '화상은 얼음이 아닌 흐르는 수돗물로 식히고 물집은 터뜨리지 않습니다.',
        ],
      },
    ],
  },
  {
    id: 'reporting-procedure',
    number: '06',
    title: '응급상황 발생 시 보고 및 대처 절차',
    subtitle: '초기 처치와 신고·전파를 지체 없이 동시에 진행합니다.',
    diagram: 'report_flow',
    sourceIds: ['nfa-firstaid', 'kacpr-cpr-2025'],
    cards: [
      {
        heading: '119 신고 시 필수 전달 정보 4가지',
        keyMessage: '정확한 위치 · 환자 상태(의식/호흡) · 인원 · 진행 중인 처치',
        points: [
          '① 정확한 위치: 부대명, 훈련장 명칭, 가까운 건물·이정표 또는 좌표',
          '② 환자 정보: 발생 인원, 대략적인 연령·성별, 발생 경위',
          '③ 의식 및 호흡: 불러서 반응하는지, 숨을 정상적으로 쉬는지',
          '④ 현재 조치: 심폐소생술, 냉각, 지혈 등 현재 시행 중인 응급처치',
        ],
      },
      {
        heading: '동시 전파 원칙',
        keyMessage: '위급 시 현장 처치자와 신고·안내자를 즉시 분담합니다.',
        points: [
          '1명은 환자 곁에서 중단 없이 초기 처치(CPR·냉각·지혈)를 시행합니다.',
          '다른 1명은 119 신고와 소속 부대 의무요원·지휘관/당직사관 보고를 동시에 진행합니다.',
          '구급차 진입로 안내 인원을 배치해 이송 지연을 줄입니다. (부대별 세부 보고체계는 공식 근거자료 확인 필요)',
        ],
      },
    ],
  },
];
