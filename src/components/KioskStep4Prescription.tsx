import React, { useState, useEffect } from 'react';
import { PatientInfo, SymptomData, HeartDiagnosis, PrescriptionItem, HospitalConfig } from '../types';
import { 
  MEDICINE_PRESET_ITEMS, 
  DOSAGE_OPTIONS, 
  TIMING_OPTIONS, 
  createDiagnosisFromSymptom 
} from '../constants/presets';
import { 
  Heart, 
  Pill, 
  Printer, 
  Save, 
  RotateCcw, 
  Plus, 
  Trash2, 
  ArrowLeft, 
  Volume2, 
  Edit3,
  Sparkles,
  CheckCircle2,
  ShoppingCart,
  Coins
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playButtonClickSound, playCelebrationSound, speakText } from '../utils/audio';

interface KioskStep4PrescriptionProps {
  patient: PatientInfo;
  symptom: SymptomData;
  diagnosis: HeartDiagnosis;
  setDiagnosis: React.Dispatch<React.SetStateAction<HeartDiagnosis>>;
  config: HospitalConfig;
  setConfig?: React.Dispatch<React.SetStateAction<HospitalConfig>>;
  onSaveRecord: () => void;
  onOpenPrintModal: () => void;
  onPrev: () => void;
}

export const KioskStep4Prescription: React.FC<KioskStep4PrescriptionProps> = ({
  patient,
  symptom,
  diagnosis,
  setDiagnosis,
  config,
  setConfig,
  onSaveRecord,
  onOpenPrintModal,
  onPrev,
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [showItemLibrary, setShowItemLibrary] = useState<boolean>(false);
  const [cartCounts, setCartCounts] = useState<Record<string, number>>({});

  const getMedicinePrice = (item: PrescriptionItem): number => {
    if (typeof item.price === 'number' && item.price >= 0) return item.price;
    switch (item.category) {
      case 'candy':
        return 500;
      case 'hug':
        return 400;
      case 'word':
        return 300;
      case 'play':
        return 1000;
      case 'action':
      default:
        return 700;
    }
  };

  const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;

  const cartTotal = diagnosis.prescriptions.reduce((sum, item) => {
    const count = cartCounts[item.id] || 0;
    return sum + getMedicinePrice(item) * count;
  }, 0);

  const cartItemCount = Object.values(cartCounts).reduce<number>(
    (sum, count) => sum + Number(count),
    0
  );

  // Initialize prescription if not set
  useEffect(() => {
    if (!diagnosis.diseaseName || diagnosis.solutionText === undefined) {
      const generated = createDiagnosisFromSymptom(symptom, patient, config);
      setDiagnosis(generated);
    }

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#f43f5e', '#a855f7', '#fbbf24', '#38bdf8'],
    });
    playCelebrationSound(config.soundEnabled);

    // Read aloud with TTS
    speakText(
      `${patient.studentName || '어린이'} 친구의 마음 처방전이 완성되었어요!`,
      config.soundEnabled && config.voiceTtsEnabled
    );
  }, [patient.studentName, config.soundEnabled, config.voiceTtsEnabled]);

  const handleResetToPreset = () => {
    playButtonClickSound(config.soundEnabled);
    const generated = createDiagnosisFromSymptom(symptom, patient, config);
    setDiagnosis(generated);
    setCartCounts({});
  };

  const handleAddPresetMedicine = (item: PrescriptionItem) => {
    playButtonClickSound(config.soundEnabled);
    setDiagnosis((prev) => ({
      ...prev,
      prescriptions: [
        ...prev.prescriptions,
        {
          ...item,
          id: `pres-${Date.now()}-${Math.random()}`,
          price: item.price ?? getMedicinePrice(item),
        },
      ],
    }));
    setShowItemLibrary(false);
  };

  const handleRemovePrescription = (id: string) => {
    playButtonClickSound(config.soundEnabled);
    setCartCounts((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setDiagnosis((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.filter((p) => p.id !== id),
    }));
  };

  const handleUpdatePrescription = <K extends keyof PrescriptionItem>(
    index: number,
    field: K,
    value: PrescriptionItem[K]
  ) => {
    const newPres = [...diagnosis.prescriptions];
    newPres[index] = {
      ...newPres[index],
      [field]: value,
    };
    setDiagnosis((prev) => ({ ...prev, prescriptions: newPres }));
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    playButtonClickSound(config.soundEnabled);
    setCartCounts((prev) => {
      const next = { ...prev };
      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }
      return next;
    });
  };

  const handleClearCart = () => {
    playButtonClickSound(config.soundEnabled);
    setCartCounts({});
  };

  const handleReadAloud = () => {
    const textToRead = `${patient.studentName || '우리'} 친구의 마음 진단명은 ${diagnosis.diseaseName}입니다. ${diagnosis.empatheticComment || ''} 맞춤 처방으로는 ${diagnosis.prescriptions.map((p, i) => `${i + 1}번째, ${p.name}, 복용법은 ${p.usage}`).join(', 그리고 ')} 입니다.`;
    speakText(textToRead, config.soundEnabled && config.voiceTtsEnabled);
  };

  return (
    <div className="max-w-3xl mx-auto py-6 sm:py-8 px-4 font-sans">
      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-full mb-3 shadow-md border-2 border-[#FFEBB7]">
          <Pill className="w-8 h-8 text-[#6BCB77] animate-pulse" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#E63946] tracking-tight flex items-center justify-center gap-2">
          <span>마음 처방전 완성!</span>
          <span className="text-[#FF8B13]">✨</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#8B4513] font-bold">
          <strong className="text-[#FF8B13]">{patient.studentName || '어린이'}</strong> 친구만을 위한 맞춤 해결책과 따뜻한 특효약이 조제되었습니다.
        </p>
      </div>

      {/* Main Prescription Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-lg border-4 border-[#FFD93D] space-y-6 relative overflow-hidden">
        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-[#FFEBB7]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReadAloud}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FFF9ED] hover:bg-[#FFEBB7] text-[#8B4513] border border-[#FFEBB7] rounded-xl text-xs font-black transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#FF8B13]" />
              <span>처방전 소리내어 읽기</span>
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-colors cursor-pointer ${
                isEditing ? 'bg-[#FF8B13] text-white shadow-xs' : 'bg-[#FFF9ED] hover:bg-[#FFEBB7] text-[#8B4513] border border-[#FFEBB7]'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? '수정 완료' : '내용 직접 수정하기'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetToPreset}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FFF9ED] hover:bg-[#FFEBB7] text-[#8B4513] border border-[#FFEBB7] rounded-xl text-xs font-black transition-colors cursor-pointer"
            title="문진표 선택에 따른 기본 처방으로 복원"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FF8B13]" />
            <span>기본 처방으로 복원</span>
          </button>
        </div>

        {/* Pharmacy Play Register */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF4E6] border-2 border-[#FFD8A8] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#FFD93D] text-[#8B4513] flex items-center justify-center shadow-xs">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-black text-[#D9480F]">
                  마음약국 계산대 놀이
                </div>
                <p className="text-[11px] sm:text-xs font-bold text-[#8B4513]">
                  아래 약마다 수량을 선택하면 금액이 자동으로 계산돼요.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border-2 border-[#FFD8A8] px-4 py-2 text-right shadow-xs">
              <div className="text-[11px] font-black text-[#8B4513]">
                담은 약 {cartItemCount}개
              </div>
              <div className="text-2xl font-black text-[#E63946] tracking-tight">
                {formatPrice(cartTotal)}
              </div>
            </div>
          </div>

          {cartItemCount > 0 && (
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between bg-white/70 rounded-xl border border-[#FFD8A8] p-3">
              <div className="flex flex-wrap gap-1.5">
                {diagnosis.prescriptions
                  .filter((item) => cartCounts[item.id] > 0)
                  .map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FFF9ED] border border-[#FFEBB7] px-2.5 py-1 text-[11px] font-black text-[#8B4513]"
                    >
                      <Coins className="w-3 h-3 text-[#FF8B13]" />
                      {item.name} x {cartCounts[item.id]}
                    </span>
                  ))}
              </div>
              <button
                type="button"
                onClick={handleClearCart}
                className="self-start sm:self-center px-3 py-1.5 rounded-xl bg-white text-[#D9480F] border border-[#FFD8A8] text-xs font-black hover:bg-[#FFF4E6] cursor-pointer"
              >
                계산 초기화
              </button>
            </div>
          )}
        </div>

        {/* Main Diagnosis, Worry & Solution Container */}
        <div className="space-y-4">
          {/* Disease / Diagnosis Header */}
          <div className="bg-[#FFF9ED] p-4 sm:p-5 rounded-2xl border-2 border-[#FFEBB7] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#E63946] bg-white px-3 py-1 rounded-full border border-[#FFEBB7] inline-flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-[#E63946] text-[#E63946]" />
                마음 진단명
              </span>
              <span className="text-xs font-bold text-[#8B4513]">
                환자: <strong className="text-[#4B2C20]">{patient.studentName || '어린이'}</strong>
              </span>
            </div>

            {isEditing ? (
              <input
                type="text"
                value={diagnosis.diseaseName}
                onChange={(e) => setDiagnosis((prev) => ({ ...prev, diseaseName: e.target.value }))}
                placeholder="마음 진단명을 입력하세요"
                className="w-full text-lg sm:text-xl font-black text-[#E63946] bg-white px-3 py-2 rounded-xl border-2 border-[#FFD93D] focus:outline-none"
              />
            ) : (
              <h3 className="text-lg sm:text-xl font-black text-[#E63946] tracking-tight flex items-center gap-2">
                <span>{diagnosis.diseaseName}</span>
              </h3>
            )}
          </div>

          {/* Direct Editable Pair: [고민] and [해결방법] */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* 1. My Worry (고민) */}
            <div className="bg-[#FFF4E6] p-4 sm:p-5 rounded-2xl border-2 border-[#FFD8A8] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#D9480F]">
                  <span className="text-base">💭</span>
                  <span>나의 고민 (아픈 마음)</span>
                </div>
                <span className="text-[10px] font-black text-[#D9480F] bg-white px-2 py-0.5 rounded-full border border-[#FFD8A8]">
                  직접 수정 가능
                </span>
              </div>
              <textarea
                rows={3}
                value={diagnosis.worryDetail !== undefined ? diagnosis.worryDetail : (symptom.detail || '')}
                onChange={(e) => setDiagnosis((prev) => ({ ...prev, worryDetail: e.target.value }))}
                placeholder="어떤 점이 속상하고 아픈가요? 편하게 적어주세요."
                className="w-full bg-white p-3 text-xs sm:text-sm font-bold text-[#4B2C20] rounded-xl border border-[#FFD8A8] focus:outline-none focus:ring-2 focus:ring-[#FF922B] leading-relaxed resize-none"
              />
              <p className="text-[10px] text-[#8B4513]/70 font-bold">
                💡 친구가 털어놓은 고민 내용이 약봉투에 예쁘게 인쇄됩니다.
              </p>
            </div>

            {/* 2. Solution (해결방법) */}
            <div className="bg-[#EBFBEE] p-4 sm:p-5 rounded-2xl border-2 border-[#B2F2BB] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#2B8A3E]">
                  <span className="text-base">💡</span>
                  <span>마음 튼튼 해결방법</span>
                </div>
                <span className="text-[10px] font-black text-[#2B8A3E] bg-white px-2 py-0.5 rounded-full border border-[#B2F2BB]">
                  직접 수정 가능
                </span>
              </div>
              <textarea
                rows={3}
                value={diagnosis.solutionText !== undefined ? diagnosis.solutionText : (diagnosis.solutionSteps?.[0] || '')}
                onChange={(e) => setDiagnosis((prev) => ({ ...prev, solutionText: e.target.value }))}
                placeholder="어떻게 하면 마음이 더 좋아질까요? 해결방법을 적어주세요."
                className="w-full bg-white p-3 text-xs sm:text-sm font-bold text-[#4B2C20] rounded-xl border border-[#B2F2BB] focus:outline-none focus:ring-2 focus:ring-[#51CF66] leading-relaxed resize-none"
              />
              <p className="text-[10px] text-[#2B8A3E]/80 font-bold">
                🌟 실천하기 좋은 해결방법이 약봉투에 쏙 담깁니다.
              </p>
            </div>
          </div>

          {/* Empathetic Comment */}
          <div className="bg-[#FFF9ED] p-3.5 rounded-2xl border border-[#FFEBB7]">
            <div className="text-[11px] font-black text-[#FF8B13] mb-1">💕 따뜻한 위로의 말씀:</div>
            {isEditing ? (
              <textarea
                rows={2}
                value={diagnosis.empatheticComment}
                onChange={(e) => setDiagnosis((prev) => ({ ...prev, empatheticComment: e.target.value }))}
                className="w-full bg-white p-2 text-xs font-bold text-[#4B2C20] rounded-lg border border-[#FFEBB7] focus:outline-none"
              />
            ) : (
              <p className="text-xs sm:text-sm text-[#4B2C20] font-bold leading-relaxed">
                "{diagnosis.empatheticComment}"
              </p>
            )}
          </div>
        </div>

        {/* Prescribed Items (Candies / Actions / Remedies Selection) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm sm:text-base font-black text-[#4B2C20] flex items-center gap-1.5">
              <Pill className="w-4 h-4 text-[#6BCB77]" />
              <span>맞춤 특효약 및 복용법 선택 ({diagnosis.prescriptions.length}개 조제됨)</span>
            </h4>

            <button
              type="button"
              onClick={() => setShowItemLibrary(!showItemLibrary)}
              className="flex items-center gap-1 text-xs font-black text-[#8B4513] bg-[#FFF9ED] hover:bg-[#FFEBB7] border border-[#FFEBB7] px-3.5 py-1.5 rounded-xl transition-all cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5 text-[#FF8B13]" />
              <span>{showItemLibrary ? '목록 닫기' : '+ 특효약 고르기 / 추가'}</span>
            </button>
          </div>

          {/* Preset Item Library Drawer */}
          {showItemLibrary && (
            <div className="p-4 sm:p-5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-2xl mb-4 space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="text-xs sm:text-sm font-black text-[#8B4513] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#FF8B13]" />
                  <span>원하는 특효약을 클릭하여 처방전에 쏙 담아보세요:</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowItemLibrary(false)}
                  className="text-xs text-[#8B4513] font-bold hover:underline cursor-pointer"
                >
                  닫기 ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                {MEDICINE_PRESET_ITEMS.map((item) => {
                  const isSelected = diagnosis.prescriptions.some((p) => p.name === item.name);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAddPresetMedicine(item)}
                      className={`text-left p-3 rounded-xl border text-xs transition-all flex flex-col justify-between gap-1 group cursor-pointer ${
                        isSelected 
                          ? 'bg-[#EBFBEE] border-[#B2F2BB]' 
                          : 'bg-white hover:bg-[#FFEBB7]/60 border-[#FFEBB7]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-[#4B2C20] line-clamp-1">{item.name}</span>
                        {isSelected ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2B8A3E] flex-shrink-0" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 text-[#FF8B13] group-hover:scale-125 transition-transform flex-shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] text-[#8B4513] font-bold line-clamp-1">
                        💊 {item.dosage} | {formatPrice(getMedicinePrice(item))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Prescriptions List with in-place selection & customization */}
          <div className="space-y-3">
            {diagnosis.prescriptions.map((p, idx) => (
              <div
                key={p.id || idx}
                className="p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#FFEBB7] hover:border-[#FFD93D] transition-all space-y-3"
              >
                {/* Header Row: Index, Name, Remove */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-1">
                    <div className="w-7 h-7 rounded-xl bg-[#FFD93D] text-[#8B4513] font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                      {idx + 1}
                    </div>
                    <input
                      type="text"
                      value={p.name}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleUpdatePrescription(idx, 'name', e.target.value)}
                      placeholder="약품명 (예: 용기 쑥쑥 비타민 사탕 1정)"
                      className="w-full font-black text-sm sm:text-base text-[#4B2C20] bg-white px-2.5 py-1 rounded-lg border border-[#FFEBB7] focus:outline-none focus:ring-2 focus:ring-[#FFD93D]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemovePrescription(p.id);
                    }}
                    className="p-1.5 text-[#E63946] hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="이 약 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Dosage & Timing Presets Selection Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                  {/* Dosage selection */}
                  <div className="sm:col-span-4 bg-white p-2 rounded-xl border border-[#FFEBB7] space-y-1">
                    <label className="text-[10px] font-black text-[#8B4513] block">
                      1회 분량 (선택/수정):
                    </label>
                    <select
                      value={p.dosage || '1회 1정'}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleUpdatePrescription(idx, 'dosage', e.target.value)}
                      className="w-full bg-[#FFF9ED] text-xs font-bold text-[#E63946] p-1.5 rounded-lg border border-[#FFEBB7] focus:outline-none"
                    >
                      {DOSAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Timing & Usage selection */}
                  <div className="sm:col-span-5 bg-white p-2 rounded-xl border border-[#FFEBB7] space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black text-[#8B4513] block">
                        복용법 및 타이밍 (선택/수정):
                      </label>
                      <select
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => {
                          if (e.target.value) {
                            handleUpdatePrescription(idx, 'timing', e.target.value);
                          }
                        }}
                        defaultValue=""
                        className="text-[10px] bg-[#FFF9ED] text-[#8B4513] font-bold px-1.5 py-0.5 rounded border border-[#FFEBB7]"
                      >
                        <option value="" disabled>
                          타이밍 추천 선택...
                        </option>
                        {TIMING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      value={p.usage}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleUpdatePrescription(idx, 'usage', e.target.value)}
                      placeholder="복용법 (예: 친구에게 다정하게 건네며 안아주기)"
                      className="w-full text-xs font-bold text-[#4B2C20] bg-[#FFF9ED] p-1.5 rounded-lg border border-[#FFEBB7] focus:outline-none"
                    />
                  </div>

                  {/* Price for pharmacy play */}
                  <div className="sm:col-span-3 bg-white p-2 rounded-xl border border-[#FFEBB7] space-y-1">
                    <label className="text-[10px] font-black text-[#8B4513] block">
                      가격:
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={0}
                        step={100}
                        value={getMedicinePrice(p)}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          handleUpdatePrescription(
                            idx,
                            'price',
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className="w-full bg-[#FFF9ED] text-xs font-black text-[#E63946] p-1.5 rounded-lg border border-[#FFEBB7] focus:outline-none"
                      />
                      <span className="text-[10px] font-black text-[#8B4513]">원</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <label className="text-[10px] font-black text-[#8B4513]">
                        수량:
                      </label>
                      <select
                        value={cartCounts[p.id] || 0}
                        onChange={(e) => handleQuantityChange(p.id, Number(e.target.value))}
                        className="flex-1 bg-[#FFF9ED] text-xs font-black text-[#E63946] p-1.5 rounded-lg border border-[#FFEBB7] focus:outline-none"
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((qty) => (
                          <option key={qty} value={qty}>
                            {qty}개
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="text-[10px] font-black text-[#FF8B13] text-right">
                      소계 {formatPrice(getMedicinePrice(p) * (cartCounts[p.id] || 0))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pharmacy Name Customization Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#EBF3FE] border-2 border-[#BCD8FD] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <label className="text-xs sm:text-sm font-black text-[#0072CE] flex items-center gap-1.5">
              <span className="text-base">🏥</span>
              <span>약봉투 약국 이름 설정</span>
            </label>
            <span className="text-[11px] text-slate-500 font-bold">
              약봉투 하단에 크게 인쇄되는 약국 상호명입니다.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              value={config.pharmacyName}
              onChange={(e) => {
                if (setConfig) {
                  setConfig((prev) => ({ ...prev, pharmacyName: e.target.value }));
                }
              }}
              placeholder="예: 행복가득 마음약국, 햇살반 약국, 우정약방"
              className="w-full bg-white px-3.5 py-2.5 rounded-xl border-2 border-[#BCD8FD] font-black text-sm text-[#0072CE] focus:outline-none focus:border-[#0072CE] placeholder:text-slate-400"
            />
          </div>

          {/* Quick Preset Chips */}
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            <span className="text-[10px] font-black text-[#0072CE] flex-shrink-0">추천 약국명:</span>
            {[
              '행복가득 마음약국',
              '햇살반 사랑약국',
              '토닥토닥 약국',
              '달콤힐링 약국',
              '용기쑥쑥 약국',
              '우정 마음약국',
            ].map((presetName) => (
              <button
                key={presetName}
                type="button"
                onClick={() => {
                  playButtonClickSound(config.soundEnabled);
                  if (setConfig) {
                    setConfig((prev) => ({ ...prev, pharmacyName: presetName }));
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                  config.pharmacyName === presetName
                    ? 'bg-[#0072CE] text-white border-[#0072CE] shadow-xs'
                    : 'bg-white text-slate-700 border-[#BCD8FD] hover:bg-[#E0EEFD]'
                }`}
              >
                {presetName}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Save & Print Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            id="btn-save-record"
            type="button"
            onClick={() => {
              playButtonClickSound(config.soundEnabled);
              onSaveRecord();
            }}
            className="w-full sm:flex-1 py-4 px-6 bg-[#6BCB77] hover:bg-[#5bb866] text-white rounded-2xl font-black text-base sm:text-lg shadow-[0_6px_0_0_#3B9646] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Save className="w-5 h-5" />
            <span>진료 차트 저장하기 💾</span>
          </button>

          <button
            id="btn-goto-print-tab"
            type="button"
            onClick={() => {
              playButtonClickSound(config.soundEnabled);
              onOpenPrintModal();
            }}
            className="w-full sm:flex-1 py-4 px-6 bg-[#FF8B13] hover:bg-[#f07f0b] text-white rounded-2xl font-black text-base sm:text-lg shadow-[0_6px_0_0_#C96500] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>약봉투 인쇄 탭으로 이동 ✂️</span>
          </button>
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-6 flex justify-start">
        <button
          type="button"
          onClick={() => {
            playButtonClickSound(config.soundEnabled);
            onPrev();
          }}
          className="px-6 py-3.5 rounded-2xl font-black text-sm text-[#8B4513] bg-white hover:bg-[#FFF9ED] border-2 border-[#FFEBB7] flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>증상 다시 작성하기</span>
        </button>
      </div>
    </div>
  );
};

