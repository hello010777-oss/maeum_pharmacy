import React from 'react';
import { SymptomData, HospitalConfig } from '../types';
import { SYMPTOM_PRESETS } from '../constants/presets';
import { 
  HeartCrack, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Flame, 
  Smile,
  Frown,
  Meh
} from 'lucide-react';
import { playButtonClickSound, speakText } from '../utils/audio';

interface KioskStep3SymptomProps {
  symptom: SymptomData;
  setSymptom: React.Dispatch<React.SetStateAction<SymptomData>>;
  studentName: string;
  onNext: () => void;
  onPrev: () => void;
  config: HospitalConfig;
}

export const KioskStep3Symptom: React.FC<KioskStep3SymptomProps> = ({
  symptom,
  setSymptom,
  studentName,
  onNext,
  onPrev,
  config,
}) => {
  const handleSelectPreset = (preset: typeof SYMPTOM_PRESETS[0]) => {
    playButtonClickSound(config.soundEnabled);
    if (preset.id === 'custom') {
      setSymptom((prev) => ({
        ...prev,
        category: '직접 내 마음 이야기 적기',
        categoryIcon: '✏️',
        detail: prev.category === '직접 내 마음 이야기 적기' ? prev.detail : '',
      }));
    } else {
      setSymptom((prev) => {
        // If current detail is empty or was a default from another preset, switch to this preset's defaultDetail
        const isOtherDefault = SYMPTOM_PRESETS.some((p) => p.defaultDetail === prev.detail);
        return {
          ...prev,
          category: preset.title,
          categoryIcon: preset.emoji,
          detail: !prev.detail.trim() || isOtherDefault ? preset.defaultDetail : prev.detail,
        };
      });
    }
  };

  const handleNextStep = () => {
    if (!symptom.category) {
      alert('아픈 마음 증상을 선택해주세요! 💖');
      return;
    }
    if (!symptom.detail.trim()) {
      alert('어떻게 아픈지 짧게라도 적어주세요. 그래야 꼭 맞는 마음 처방약을 지어줄 수 있어요! 😊');
      return;
    }
    playButtonClickSound(config.soundEnabled);
    speakText(
      `${studentName} 친구의 아픈 마음을 들었어요. 이제 꼭 맞는 맞춤 처방전을 만들어드릴게요!`,
      config.soundEnabled && config.voiceTtsEnabled
    );
    onNext();
  };

  const getThermometerEmoji = (level: number) => {
    switch (level) {
      case 1:
        return { emoji: '🙂', text: '살짝 콕콕 (1단계)', color: 'text-blue-500' };
      case 2:
        return { emoji: '🙁', text: '조금 시무룩 (2단계)', color: 'text-amber-500' };
      case 3:
        return { emoji: '😢', text: '마음이 찌릿 (3단계)', color: 'text-orange-500' };
      case 4:
        return { emoji: '😭', text: '많이 속상해요 (4단계)', color: 'text-rose-500' };
      case 5:
        return { emoji: '💔', text: '마음이 펑펑 아파요 (5단계)', color: 'text-red-600' };
      default:
        return { emoji: '😐', text: '보통', color: 'text-slate-500' };
    }
  };

  const currentLevelInfo = getThermometerEmoji(symptom.painLevel);

  return (
    <div className="max-w-3xl mx-auto py-6 sm:py-8 px-4 font-sans">
      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-full mb-3 shadow-md border-2 border-[#FFEBB7]">
          <HeartCrack className="w-8 h-8 text-[#E63946] animate-pulse" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#E63946] tracking-tight">
          마음 진료실 & 문진표 🩺
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#8B4513] font-bold">
          <strong className="text-[#FF8B13]">{studentName || '환자'}</strong> 친구, 오늘 어떤 일 때문에 마음이 아팠나요?
        </p>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-lg border-4 border-[#FFD93D] space-y-6">
        {/* Step 1: Preset Category Cards */}
        <div>
          <label className="block text-sm font-black text-[#8B4513] mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FF8B13]" />
              <span>1. 어떤 마음의 아픔인가요? (클릭하여 선택)</span>
            </span>
            <span className="text-xs text-[#E63946] font-black">*필수 선택</span>
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {SYMPTOM_PRESETS.map((preset) => {
              const isSelected = symptom.category === preset.title;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#E63946] bg-[#FFD93D]/30 shadow-md scale-102 ring-2 ring-[#E63946]'
                      : 'border-[#FFEBB7] bg-[#FFF9ED] hover:bg-white hover:border-[#FFD93D]'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl mb-2">{preset.emoji}</div>
                  <div className="font-black text-xs sm:text-sm text-[#4B2C20] leading-snug">
                    {preset.title}
                  </div>
                  <div className="text-[11px] text-[#8B4513]/80 mt-1 line-clamp-2">
                    {preset.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Pain Thermometer */}
        <div className="bg-[#FFF9ED] p-4 sm:p-5 rounded-2xl border-2 border-[#FFEBB7]">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs sm:text-sm font-black text-[#8B4513] flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#FF8B13]" />
              <span>2. 마음 아픔 온도계 (속상한 정도를 골라주세요)</span>
            </label>
            <span className={`text-xs sm:text-sm font-black flex items-center gap-1 ${currentLevelInfo.color}`}>
              <span className="text-base">{currentLevelInfo.emoji}</span>
              <span>{currentLevelInfo.text}</span>
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 mt-3">
            {[1, 2, 3, 4, 5].map((lvl) => {
              const info = getThermometerEmoji(lvl);
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    playButtonClickSound(config.soundEnabled);
                    setSymptom((prev) => ({ ...prev, painLevel: lvl }));
                  }}
                  className={`py-2.5 rounded-xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    symptom.painLevel === lvl
                      ? 'bg-[#E63946] text-white border-[#E63946] font-black shadow-[0_4px_0_0_#A8202C] scale-105'
                      : 'bg-white text-[#8B4513] border-[#FFEBB7] hover:bg-[#FFEBB7]/40'
                  }`}
                >
                  <span className="text-xl">{info.emoji}</span>
                  <span className="text-xs font-black">{lvl}단계</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Detail Text Description */}
        <div>
          <div className="mb-2">
            <label className="text-sm font-black text-[#8B4513] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FF8B13]" />
              <span>3. 어떻게 아픈지 구체적으로 적어주세요 (약봉투에 인쇄돼요!)</span>
            </label>
          </div>

          <textarea
            id="input-symptom-detail"
            rows={4}
            value={symptom.detail}
            onChange={(e) => setSymptom((prev) => ({ ...prev, detail: e.target.value }))}
            placeholder={
              symptom.category === '직접 내 마음 이야기 적기'
                ? '내가 겪은 일이나 아픈 마음을 자유롭게 적어주세요. 적어준 이야기가 처방전과 약봉투에 그대로 실려요!'
                : '예: 3교시 체육 시간에 축구할 때 친구가 내 말을 오해해서 소리를 질러서 마음이 너무 속상했어요. 사과하고 다시 친하게 지내고 싶어요.'
            }
            className="w-full p-4 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-2xl text-sm sm:text-base font-bold text-[#4B2C20] placeholder-[#8B4513]/40 focus:bg-white focus:border-[#FFD93D] focus:outline-none transition-all resize-none leading-relaxed"
          />

          {/* Quick sentence suggestion chips */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            <span className="text-[11px] font-black text-[#8B4513] self-center mr-1">자주 쓰는 표현:</span>
            {[
              '친구랑 다시 화해하고 싶어요',
              '혼나서 부끄럽고 눈물이 났어요',
              '숙제를 깜빡해서 가슴이 떨려요',
              '선생님의 칭찬 한마디가 필요해요',
              '더 잘하고 싶었는데 아쉬워요',
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  playButtonClickSound(config.soundEnabled);
                  setSymptom((prev) => ({
                    ...prev,
                    detail: prev.detail ? `${prev.detail} ${chip}` : chip,
                  }));
                }}
                className="text-xs bg-[#FFF9ED] hover:bg-[#FFD93D]/40 text-[#8B4513] px-3 py-1 rounded-xl transition-colors border border-[#FFEBB7] font-bold cursor-pointer"
              >
                + {chip}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between mt-6">
        <button
          id="btn-step3-prev"
          type="button"
          onClick={() => {
            playButtonClickSound(config.soundEnabled);
            onPrev();
          }}
          className="px-6 py-3.5 rounded-2xl font-black text-sm text-[#8B4513] bg-white hover:bg-[#FFF9ED] border-2 border-[#FFEBB7] flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>이름 다시 선택 (접수처)</span>
        </button>

        <button
          id="btn-step3-next"
          type="button"
          onClick={handleNextStep}
          className="px-8 py-3.5 rounded-2xl font-black text-base text-white bg-[#4D96FF] hover:bg-[#3d85ee] shadow-[0_6px_0_0_#3166B0] active:translate-y-1 active:shadow-none flex items-center gap-2 transition-all cursor-pointer"
        >
          <span>마음 처방전 & 약봉투 받기 💊</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
