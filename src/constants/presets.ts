import { PrescriptionItem, HospitalConfig, HeartDiagnosis, PatientInfo, SymptomData } from '../types';

export const DEFAULT_HOSPITAL_CONFIG: HospitalConfig = {
  schoolName: '',
  className: '',
  doctorTeacherName: '마음지킴이 선생님',
  hospitalName: '어린이 마음 클리닉',
  pharmacyName: '행복가득 마음약국',
  stampText: '참사랑 조제인',
  themeColor: 'pastel-pink',
  soundEnabled: true,
  voiceTtsEnabled: true,
};

export const SYMPTOM_PRESETS = [
  {
    id: 'friend',
    title: '친구와 다투거나 서운해요',
    emoji: '💔',
    iconName: 'HeartCrack',
    color: 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100',
    description: '친구랑 사소한 오해가 생겼거나 마음이 상했어요.',
    defaultDetail: '친구와 놀다가 오해가 생겨서 속상하고 화해하고 싶어요.',
    solutionText: '내 서운했던 마음을 차분하게 정리하고, 친구에게 "그때 내 마음은 이랬어"라고 다정하게 말하며 하이파이브하기 🤝',
    empatheticComment: '친구와 사소한 오해가 생겨서 마음이 많이 아팠겠구나. 서로의 마음을 솔직하게 나누면 분명 다시 사이좋은 친구가 될 수 있을 거야.',
    cheerSlogan: '진심을 담아 먼저 손 내밀면 언제든 다시 친해질 수 있어! 💖',
    solutionSteps: [
      '친구에게 다가가 따뜻한 목소리로 내 마음 전하기',
    ],
    suggestedPrescription: [
      {
        id: 'p-1',
        name: '화해 쑥쑥 비타민 사탕 1정',
        category: 'candy' as const,
        usage: '친구에게 "미안해, 같이 놀자!"라고 먼저 말하고 달콤하게 냠냠',
        timing: '쉬는 시간 즉시',
        dosage: '1회 1정',
      },
      {
        id: 'p-2',
        name: '따뜻한 눈맞춤 하이파이브 3회',
        category: 'action' as const,
        usage: '친구와 눈을 마주치며 방긋 웃고 손바닥 마주치기',
        timing: '하교 전까지',
        dosage: '1일 3회',
      },
      {
        id: 'p-3',
        name: '용기 솔솔 마음밴드 부착',
        category: 'hug' as const,
        usage: '선생님께 "속상했어요" 털어놓고 따뜻한 포옹 받기',
        timing: '필요시 수시로',
        dosage: '1회 1회',
      },
    ],
  },
  {
    id: 'mistake',
    title: '실수해서 부끄럽고 슬퍼요',
    emoji: '🥺',
    iconName: 'Sparkles',
    color: 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100',
    description: '공부나 놀이 중에 실수해서 혼날까 봐 걱정돼요.',
    defaultDetail: '실수를 해서 부끄럽고 다시 잘할 수 있을지 불안해요.',
    solutionText: '누구나 실수하면서 성장한다는 걸 기억하고, 심호흡 3번 후 "다음엔 더 잘할 수 있어!" 외치기 🌟',
    empatheticComment: '실수해서 부끄럽고 당황스러웠지? 하지만 모든 사람은 실수를 통해 배워간단다. 기죽지 말고 훌훌 털어버리자!',
    cheerSlogan: '실수는 성장의 기회! 넌 언제나 다시 해낼 수 있어! 🌟',
    solutionSteps: [
      '심호흡 3번 후 "다음엔 더 잘할 수 있어!" 외치기',
    ],
    suggestedPrescription: [
      {
        id: 'p-4',
        name: '괜찮아 훌훌 털기 마이쮸 2개',
        category: 'candy' as const,
        usage: '"누구나 실수할 수 있어!"라고 스스로에게 토닥이며 씹기',
        timing: '마음이 무거울 때',
        dosage: '1회 2정',
      },
      {
        id: 'p-5',
        name: '어깨 으쓱으쓱 당당 체조 10초',
        category: 'action' as const,
        usage: '양어깨를 활짝 펴고 깊은 한숨 대신 심호흡 3번 하기',
        timing: '수업 시작 전',
        dosage: '1일 2회',
      },
      {
        id: 'p-6',
        name: '다시도전 슈퍼 파워 칭찬 1회',
        category: 'word' as const,
        usage: '내 공책에 별 스티커를 붙이고 나 자신 칭찬하기',
        timing: '오늘 저녁',
        dosage: '1회',
      },
    ],
  },
  {
    id: 'anxious',
    title: '발표나 시험 때문에 떨려요',
    emoji: '😰',
    iconName: 'AlertCircle',
    color: 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100',
    description: '앞에 나가기 긴장되고 가슴이 두근두근 떨려요.',
    defaultDetail: '발표나 시험을 앞두고 너무 긴장되고 떨려요.',
    solutionText: '가슴에 손을 얹고 천천히 심호흡하며 "나는 준비 잘했어, 최고야!" 속삭이고 당당하게 시작하기 🎈',
    empatheticComment: '앞에 나서는 건 어른들도 가슴이 쿵쾅거리는 일이야. 네가 열심히 준비한 만큼 스스로를 믿어보자!',
    cheerSlogan: '떨리는 건 잘하고 싶다는 마음의 증거야! 넌 멋지게 해낼 거야! 🎈',
    solutionSteps: [
      '천천히 심호흡하며 "나는 준비 잘했어, 최고야!" 속삭이기',
    ],
    suggestedPrescription: [
      {
        id: 'p-7',
        name: '자신감 퐁퐁 레몬 젤리 1개',
        category: 'candy' as const,
        usage: '상큼한 젤리를 먹으며 "나는 준비됐어!" 외치기',
        timing: '발표 5분 전',
        dosage: '1회 1개',
      },
      {
        id: 'p-8',
        name: '마법의 복식호흡 5회 복용',
        category: 'action' as const,
        usage: '배에 손을 얹고 코로 숨 들이쉬고 입으로 후~ 내뱉기',
        timing: '두근거릴 때마다',
        dosage: '수시 복용',
      },
      {
        id: 'p-9',
        name: '엄지 척! 최고 부적 스티커',
        category: 'word' as const,
        usage: '손등에 엄지척 도장을 찍고 마음속으로 3번 보기',
        timing: '시작 직전',
        dosage: '1회',
      },
    ],
  },
  {
    id: 'praise',
    title: '칭찬과 격려가 고파요',
    emoji: '🌟',
    iconName: 'Star',
    color: 'bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100',
    description: '오늘 열심히 했는데 칭찬받고 인정받고 싶어요.',
    defaultDetail: '오늘 하루 정말 열심히 노력했는데 칭찬받고 싶어요.',
    solutionText: '오늘 내가 스스로 잘한 일 3가지를 칭찬해주고, 선생님과 친구들에게 자랑스럽게 미소 짓기 👑',
    empatheticComment: '오늘 하루 정말 고생 많았어! 네가 노력한 모든 순간들이 반짝반짝 빛나고 있단다.',
    cheerSlogan: '오늘도 보이지 않는 곳에서 최선을 다한 네가 진짜 영웅이야! 👑',
    solutionSteps: [
      '스스로에게 "참 잘했어!" 안아주며 미소 짓기',
    ],
    suggestedPrescription: [
      {
        id: 'p-10',
        name: '특급 반짝이 왕별 칭찬 사탕 1정',
        category: 'candy' as const,
        usage: '선생님과 짝꿍에게 "오늘 나 멋졌지?" 자랑하고 사탕 먹기',
        timing: '식후 30분',
        dosage: '1회 1정',
      },
      {
        id: 'p-11',
        name: '선생님의 따뜻한 머리 쓰담쓰담 1회',
        category: 'hug' as const,
        usage: '선생님 교탁 앞으로 가서 반짝이는 눈망울로 바라보기',
        timing: '쉬는 시간',
        dosage: '1일 1회',
      },
      {
        id: 'p-12',
        name: '오늘의 영웅 표창장 발급',
        category: 'word' as const,
        usage: '마음약봉투를 책상 앞에 붙이고 스스로 뿌듯해하기',
        timing: '하루 종일',
        dosage: '항상',
      },
    ],
  },
  {
    id: 'lonely',
    title: '혼자인 것 같아 외로워요',
    emoji: '🌧️',
    iconName: 'CloudRain',
    color: 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100',
    description: '친구들이 나랑 안 놀아주는 것 같고 심심해요.',
    defaultDetail: '쉬는 시간에 혼자 있어서 외롭고 친구들과 어울리고 싶어요.',
    solutionText: '친구에게 먼저 다가가 "나랑 같이 놀자!" 한마디 건네고, 재미있는 놀이에 용기내어 쏙 들어가기 🌈',
    empatheticComment: '혼자 있는 것 같아 쓸쓸하고 외로웠구나. 언제든 선생님과 친구들이 네 곁에 있다는 걸 잊지 마!',
    cheerSlogan: '너는 우리 모두에게 정말 소중하고 특별한 친구야! 🌈',
    solutionSteps: [
      '친구에게 "나랑 같이 놀자!" 한마디 건네보기',
    ],
    suggestedPrescription: [
      {
        id: 'p-13',
        name: '다정 열매 초콜릿 1조각',
        category: 'candy' as const,
        usage: '친구에게 "초콜릿 하나 먹을래? 나랑 놀자!" 건네보기',
        timing: '점심시간',
        dosage: '1회 1개',
      },
      {
        id: 'p-14',
        name: '선생님과의 5분 비밀 티타임',
        category: 'hug' as const,
        usage: '선생님과 오늘 있었던 재미있는 이야기 3가지 나누기',
        timing: '방과 후',
        dosage: '1회',
      },
      {
        id: 'p-15',
        name: '함께 보드게임 놀이 1판',
        category: 'play' as const,
        usage: '교실 보드게임 코너에서 친구 1명 초대하기',
        timing: '자율 시간',
        dosage: '1일 1판',
      },
    ],
  },
  {
    id: 'angry',
    title: '화가 나고 답답해요',
    emoji: '😤',
    iconName: 'Flame',
    color: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100',
    description: '내 생각대로 안 되거나 억울해서 불끈불끈 화나요.',
    defaultDetail: '억울하고 화가 나서 마음이 쿵쾅거리고 답답해요.',
    solutionText: '시원한 물을 한 컵 마시며 1부터 10까지 세고, 후~ 숨을 내쉬며 차분하게 내 생각 말하기 🌬️',
    empatheticComment: '내 맘대로 안 되거나 억울해서 가슴이 쿵쾅거렸구나. 화가 나는 건 자연스러운 감정이지만, 차분히 가라앉히면 기분이 훨씬 좋아질 거야.',
    cheerSlogan: '화난 마음은 바람처럼 훌훌 날려 보내자! 🌬️',
    solutionSteps: [
      '시원한 물 마시며 1부터 10까지 세고 차분하게 이야기하기',
    ],
    suggestedPrescription: [
      {
        id: 'p-16',
        name: '화 식히기 쿨쿨 멘토스 1알',
        category: 'candy' as const,
        usage: '시원한 물 한 컵 마시고 숫자 1부터 10까지 천천히 세기',
        timing: '화가 날 때 즉시',
        dosage: '1회 1알',
      },
      {
        id: 'p-17',
        name: '종이 찢기 스트레스 날리기 1장',
        category: 'action' as const,
        usage: '이면지에 화난 감정을 마구 낙서한 뒤 팍팍 찢어 휴지통에 슛!',
        timing: '진정실 코너에서',
        dosage: '1회 1장',
      },
      {
        id: 'p-18',
        name: '마음 진정 푹신 베개 펀치 3회',
        category: 'action' as const,
        usage: '푹신한 쿠션을 팡팡 두드려 마음속 불꽃 끄기',
        timing: '안정 필요시',
        dosage: '3회',
      },
    ],
  },
  {
    id: 'family',
    title: '가족/형제와 다퉜어요',
    emoji: '🏠',
    iconName: 'Home',
    color: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100',
    description: '집에서 형제, 자매, 부모님과 다퉈서 속상해요.',
    defaultDetail: '집에서 다투고 와서 기분이 가라앉고 속상해요.',
    solutionText: '집에 가서 먼저 밝게 인사하고, "사랑해요/미안해요" 손하트를 날리며 포근하게 안아주기 🏡',
    empatheticComment: '가장 소중한 가족과 다퉈서 마음이 무거웠겠구나. 집에 가서 먼저 다정하게 손을 흔들며 사랑한다고 말해보자.',
    cheerSlogan: '가족은 가장 따뜻한 내 편! 사랑하는 마음은 언제나 통해요! 🏡',
    solutionSteps: [
      '집에 가서 먼저 인사하고 "사랑해요" 안아주기',
    ],
    suggestedPrescription: [
      {
        id: 'p-19',
        name: '사랑해 손하트 마카롱 쿠폰',
        category: 'candy' as const,
        usage: '집에 가서 가족에게 손하트를 날리고 먼저 인사하기',
        timing: '집에 도착하자마자',
        dosage: '1회',
      },
      {
        id: 'p-20',
        name: '비밀 감사 쪽지 전달 1장',
        category: 'word' as const,
        usage: '"사실 미안했어, 사랑해" 작은 메모 남기기',
        timing: '잠들기 전',
        dosage: '1회 1장',
      },
      {
        id: 'p-21',
        name: '따뜻한 온기 충전 차 한 잔',
        category: 'hug' as const,
        usage: '따뜻한 물 한 잔 마시며 가족과 포근한 대화 나누기',
        timing: '저녁 시간',
        dosage: '1회',
      },
    ],
  },
  {
    id: 'custom',
    title: '직접 내 마음 이야기 적기',
    emoji: '✏️',
    iconName: 'Edit3',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100',
    description: '나만의 특별한 고민이나 아픈 마음을 직접 써볼래요.',
    defaultDetail: '',
    solutionText: '솔직하게 내 마음을 표현한 나를 칭찬하고, 따뜻한 마음약과 함께 신나게 웃어보기 ✨',
    empatheticComment: '친구가 솔직하게 털어놓은 마음 이야기를 잘 들었어요. 어떤 고민이든 털어놓으면 마음이 한결 가벼워지고 편안해질 거예요.',
    cheerSlogan: '너의 솔직하고 소중한 마음을 언제나 응원해! ✨',
    solutionSteps: [
      '솔직하게 털어놓은 나를 칭찬하고 미소 짓기',
    ],
    suggestedPrescription: [
      {
        id: 'p-c1',
        name: '포근포근 사랑의 포옹 3회',
        category: 'hug' as const,
        usage: '친구, 선생님 또는 부모님과 5초간 꼬옥 안아주기',
        timing: '하루 3번 식후 30분',
        dosage: '1회 3회',
      },
      {
        id: 'p-c2',
        name: '용기 쑥쑥 비타민 사탕 1정',
        category: 'candy' as const,
        usage: '"나는 할 수 있어!" 외치며 달콤하게 섭취',
        timing: '마음이 답답할 때마다 즉시',
        dosage: '1회 1정',
      },
      {
        id: 'p-c3',
        name: '걱정 날리기 심호흡 풍선 5회',
        category: 'action' as const,
        usage: '코로 숨을 크게 마시고 입으로 후~ 걱정 날리기',
        timing: '필요할 때 수시로',
        dosage: '1회 5회',
      },
    ],
  },
];

export const PHOTO_STICKERS = [
  { id: 'stethoscope', name: '청진기', emoji: '🩺', label: '의사 청진기' },
  { id: 'nurse_cap', name: '간호사 모자', emoji: '👩‍⚕️', label: '병원 모자' },
  { id: 'sparkle', name: '반짝이', emoji: '✨', label: '용기 반짝이' },
  { id: 'heart', name: '하트 하트', emoji: '💖', label: '사랑 하트' },
  { id: 'bandage', name: '마음 밴드', emoji: '🩹', label: '토닥 밴드' },
  { id: 'crown', name: '왕관', emoji: '👑', label: '용기 왕관' },
  { id: 'angel', name: '천사 날개', emoji: '🪽', label: '수호천사' },
  { id: 'pill', name: '마법 알약', emoji: '💊', label: '행복 캡슐' },
];

export const DOSAGE_OPTIONS = [
  '1회 1정',
  '1회 2정',
  '1회 3회',
  '1일 3회',
  '1일 2회',
  '10초간',
  '5분간',
  '필요할 때마다',
  '매일 밤',
];

export const TIMING_OPTIONS = [
  '식후 30분',
  '마음이 답답할 때 즉시',
  '긴장되거나 떨릴 때',
  '쉬는 시간마다',
  '친구를 만날 때',
  '아침 기상 직후',
  '잠들기 전 30분',
  '수시로',
];

export const MEDICINE_PRESET_ITEMS: PrescriptionItem[] = [
  {
    id: 'm-1',
    name: '포근포근 사랑의 포옹 3회',
    category: 'hug',
    usage: '친구, 선생님 또는 부모님과 5초간 꼬옥 안아주기',
    timing: '하루 3번 식후 30분',
    dosage: '1회 3회',
  },
  {
    id: 'm-2',
    name: '용기 쑥쑥 비타민 사탕 1정',
    category: 'candy',
    usage: '"나는 할 수 있어!" 외치며 달콤하게 섭취',
    timing: '긴장될 때마다 즉시',
    dosage: '1회 1정',
  },
  {
    id: 'm-3',
    name: '걱정 날리기 심호흡 풍선 5회',
    category: 'action',
    usage: '코로 숨을 크게 마시고 입으로 후~ 걱정 날리기',
    timing: '답답할 때 수시로',
    dosage: '1회 5회',
  },
  {
    id: 'm-4',
    name: '달콤한 칭찬 초콜릿 1조각',
    category: 'candy',
    usage: '입안 가득 달콤함을 느끼며 "오늘 참 잘했어" 속삭이기',
    timing: '기분 가라앉을 때',
    dosage: '1회 1조각',
  },
  {
    id: 'm-5',
    name: '화해 솔솔 하이파이브 1회',
    category: 'action',
    usage: '친구와 눈 마주치며 손바닥 짝! 마주치기',
    timing: '쉬는 시간 즉시',
    dosage: '1일 3회',
  },
  {
    id: 'm-6',
    name: '토닥토닥 마음 반창고',
    category: 'word',
    usage: '아픈 마음에 "괜찮아, 다 잘될 거야" 따뜻하게 붙여주기',
    timing: '마음 상했을 때',
    dosage: '1회 1매',
  },
  {
    id: 'm-7',
    name: '자신감 충전 엄지 척 도장',
    category: 'word',
    usage: '거울 속 자신을 보며 "오늘도 멋졌어!" 칭찬하기',
    timing: '아침 기상 후 & 하교 시',
    dosage: '1일 2회',
  },
  {
    id: 'm-8',
    name: '어깨 으쓱 당당 댄스 10초',
    category: 'action',
    usage: '신나는 엉덩이 댄스를 추며 미소 짓기',
    timing: '우울할 때 1회',
    dosage: '10초간',
  },
  {
    id: 'm-9',
    name: '스트레스 싹쓸이 종이비행기',
    category: 'play',
    usage: '속상한 일을 적어 종이비행기로 멀리 날리기',
    timing: '방과 후',
    dosage: '1회 1대',
  },
  {
    id: 'm-10',
    name: '시원한 마음 힐링 물 한 컵',
    category: 'action',
    usage: '시원한 물을 천천히 꿀꺽꿀꺽 마시며 10초 세기',
    timing: '화가 날 때 즉시',
    dosage: '1회 1컵',
  },
  {
    id: 'm-11',
    name: '달콤한 꿀잠 꿈나라 여행 1회',
    category: 'action',
    usage: '좋아하는 인형을 안고 따뜻하게 이불 덮기',
    timing: '취침 전 30분',
    dosage: '매일 밤',
  },
  {
    id: 'm-12',
    name: '반짝반짝 웃음 비타민 젤리',
    category: 'candy',
    usage: '친구와 함께 하나씩 나누어 먹으며 까르르 웃기',
    timing: '친구와 놀 때',
    dosage: '1회 2개',
  },
];

export function createDiagnosisFromSymptom(
  symptom: SymptomData,
  patient: PatientInfo,
  config: HospitalConfig
): HeartDiagnosis {
  const isCustom = symptom.category === '직접 내 마음 이야기 적기' || symptom.category === 'custom';

  if (isCustom) {
    const customStory = symptom.detail.trim() || '직접 적은 내 마음 이야기';
    return {
      diseaseName: customStory.length > 20 ? `${customStory.slice(0, 20)}...` : customStory,
      worryDetail: symptom.detail.trim() || '마음이 속상하고 답답해서 털어놓고 싶어요.',
      solutionText: '솔직하게 내 마음을 털어놓은 나를 칭찬하고, 선생님이나 친구와 함께 따뜻하게 이야기 나누기 ✨',
      empatheticComment: `${patient.studentName ? `${patient.studentName} 친구가` : '우리 친구가'} 솔직하게 털어놓은 마음 이야기를 잘 들었어요. 어떤 고민이든 털어놓으면 마음이 한결 가벼워지고 편안해질 거예요.`,
      prescriptions: [
        {
          id: `pres-${Date.now()}-1`,
          name: '포근포근 사랑의 포옹 3회',
          category: 'hug',
          usage: '친구, 선생님 또는 부모님과 5초간 꼬옥 안아주기',
          timing: '하루 3번 식후 30분',
          dosage: '1회 3회',
        },
        {
          id: `pres-${Date.now()}-2`,
          name: '용기 쑥쑥 비타민 사탕 1정',
          category: 'candy',
          usage: '"나는 할 수 있어!" 외치며 달콤하게 섭취',
          timing: '마음이 답답할 때마다 즉시',
          dosage: '1회 1정',
        },
        {
          id: `pres-${Date.now()}-3`,
          name: '걱정 날리기 심호흡 풍선 5회',
          category: 'action',
          usage: '코로 숨을 크게 마시고 입으로 후~ 걱정 날리기',
          timing: '필요할 때 수시로',
          dosage: '1회 5회',
        },
      ],
      solutionSteps: [
        '솔직하게 털어놓은 나를 칭찬하고 미소 짓기',
      ],
      cheerSlogan: `${patient.studentName ? `${patient.studentName} 친구의` : '너의'} 소중한 마음을 언제나 응원해! ✨`,
      teacherNote: `${config.doctorTeacherName || '선생님'}이 항상 곁에서 응원하고 지켜줄게! ❤️`,
    };
  }

  // Find matched preset
  const preset = SYMPTOM_PRESETS.find(
    (p) => p.title === symptom.category || p.id === symptom.category
  ) || SYMPTOM_PRESETS[0];

  const diseaseTitle = preset.title;
  const prescriptions = preset.suggestedPrescription && preset.suggestedPrescription.length > 0
    ? preset.suggestedPrescription.map((p, idx) => ({
        ...p,
        id: `pres-${Date.now()}-${idx}`,
      }))
    : [
        {
          id: `pres-${Date.now()}-1`,
          name: '따뜻한 마음 토닥토닥 캔디 1정',
          category: 'candy',
          usage: '달콤한 사탕을 먹으며 "괜찮아" 스스로에게 말하기',
          timing: '쉬는 시간 즉시',
          dosage: '1회 1정',
        },
        {
          id: `pres-${Date.now()}-2`,
          name: '기분 전환 스트레칭 10초',
          category: 'action',
          usage: '두 팔을 번쩍 들고 기지개를 켜며 미소 짓기',
          timing: '수시로',
          dosage: '1일 3회',
        },
      ];

  return {
    diseaseName: diseaseTitle,
    worryDetail: symptom.detail.trim() || preset.defaultDetail,
    solutionText: preset.solutionText || '내 마음을 차분히 인정하고 좋아하는 활동으로 긍정 에너지 채우기 🌟',
    empatheticComment: preset.empatheticComment || `${patient.studentName || '친구'}의 속상한 마음을 잘 알겠어요. 따뜻한 마음약과 함께 훌훌 털어내봐요!`,
    prescriptions,
    solutionSteps: preset.solutionSteps || [
      preset.solutionText || '좋아하는 활동으로 긍정 에너지 채우기',
    ],
    cheerSlogan: preset.cheerSlogan || `${patient.studentName || '너'}는 세상에서 가장 빛나는 별이야! ✨`,
    teacherNote: `${config.doctorTeacherName || '선생님'}이 언제나 응원할게! ❤️`,
  };
}

