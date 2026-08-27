import React, { useState, useEffect } from 'react';
import { PatientInfo, HospitalConfig } from '../types';
import { User, Sparkles, ArrowRight, Heart, Users, Plus, Trash2, CheckCircle2, BookmarkPlus, Edit3, X, Check } from 'lucide-react';
import { playButtonClickSound, speakText } from '../utils/audio';

interface KioskStep1PatientProps {
  patient: PatientInfo;
  setPatient: React.Dispatch<React.SetStateAction<PatientInfo>>;
  onNext: () => void;
  config: HospitalConfig;
  savedStudents: string[];
  setSavedStudents: React.Dispatch<React.SetStateAction<string[]>>;
}

export const KioskStep1Patient: React.FC<KioskStep1PatientProps> = ({
  patient,
  setPatient,
  onNext,
  config,
  savedStudents,
  setSavedStudents,
}) => {
  const [showBatchModal, setShowBatchModal] = useState<boolean>(false);
  const [batchInput, setBatchInput] = useState<string>('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const handleNameChange = (name: string) => {
    setPatient((prev) => ({ ...prev, studentName: name }));
  };

  // Save current typed name into saved students list
  const handleSaveCurrentName = () => {
    const trimmed = patient.studentName.trim();
    if (!trimmed) {
      alert('저장할 학생 이름을 먼저 입력해주세요! 😊');
      return;
    }
    if (savedStudents.includes(trimmed)) {
      setSaveSuccessMsg(`'${trimmed}' 학생은 이미 명단에 등록되어 있습니다.`);
      setTimeout(() => setSaveSuccessMsg(null), 2500);
      return;
    }

    const updated = [...savedStudents, trimmed];
    setSavedStudents(updated);
    try {
      localStorage.setItem('heart_hospital_saved_students', JSON.stringify(updated));
    } catch {}
    playButtonClickSound(config.soundEnabled);
    setSaveSuccessMsg(`'${trimmed}' 학생을 우리반 명단에 저장했습니다! 🎉`);
    setTimeout(() => setSaveSuccessMsg(null), 2500);
  };

  // Remove student from saved roster
  const handleDeleteSavedStudent = (nameToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedStudents.filter((name) => name !== nameToDelete);
    setSavedStudents(updated);
    try {
      localStorage.setItem('heart_hospital_saved_students', JSON.stringify(updated));
    } catch {}
    playButtonClickSound(config.soundEnabled);
  };

  // Batch add students from modal
  const handleSaveBatch = () => {
    if (!batchInput.trim()) {
      setShowBatchModal(false);
      return;
    }
    // Parse names by comma, newline, or space
    const parsed = batchInput
      .split(/[\n,]+/)
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    const merged = Array.from(new Set([...savedStudents, ...parsed]));
    setSavedStudents(merged);
    try {
      localStorage.setItem('heart_hospital_saved_students', JSON.stringify(merged));
    } catch {}
    playButtonClickSound(config.soundEnabled);
    setShowBatchModal(false);
    setBatchInput('');
    setSaveSuccessMsg(`${parsed.length}명의 학생을 명단에 추가했습니다! ✨`);
    setTimeout(() => setSaveSuccessMsg(null), 2500);
  };

  // Direct start next step (문진)
  const handleStartNext = () => {
    if (!patient.studentName.trim()) {
      alert('환자(어린이)의 이름을 입력해주세요! 😊');
      return;
    }
    playButtonClickSound(config.soundEnabled);
    speakText(
      `반가워요, ${patient.studentName} 친구! 어디가 아픈지 마음 문진표를 작성해볼까요?`,
      config.soundEnabled && config.voiceTtsEnabled
    );
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 px-4 font-sans">
      {/* Title Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-full mb-3 shadow-md border-2 border-[#FFEBB7]">
          <Heart className="w-8 h-8 fill-[#E63946] text-[#E63946] animate-pulse" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#E63946] tracking-tight">
          어린이 마음 클리닉 🏥
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#8B4513] font-bold">
          오늘 찾아온 친구의 이름을 적고 바로 문진을 시작하세요!
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-lg border-4 border-[#FFD93D] space-y-6">
        {/* Name Input Area */}
        <div>
          <label className="block text-sm font-black text-[#8B4513] mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-6 bg-[#6BCB77] rounded-md flex items-center justify-center text-white text-xs">
                <User className="w-3.5 h-3.5" />
              </span>
              <span>환자 어린이 이름</span>
              <span className="text-[#E63946]">*</span>
            </span>
            <span className="text-xs text-[#8B4513]/70 font-bold">이름을 입력 후 Enter를 누르면 바로 문진으로 이동합니다</span>
          </label>

          <div className="relative">
            <input
              id="input-patient-name"
              type="text"
              value={patient.studentName}
              onChange={(e) => handleNameChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleStartNext();
                }
              }}
              placeholder="환자 어린이 이름을 입력하세요 (예: 김하늘)"
              className="w-full text-xl sm:text-2xl font-black px-5 py-4 sm:py-5 bg-[#FFF9ED] border-3 border-[#FFEBB7] rounded-2xl focus:bg-white focus:border-[#FFD93D] focus:outline-none transition-all text-[#4B2C20] placeholder-[#8B4513]/40 shadow-inner"
              autoFocus
            />
            {patient.studentName && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6BCB77]">
                <CheckCircle2 className="w-7 h-7 fill-[#6BCB77] text-white" />
              </span>
            )}
          </div>

          {/* Quick Save Name Button & Feedback */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
            <button
              type="button"
              onClick={handleSaveCurrentName}
              disabled={!patient.studentName.trim()}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                patient.studentName.trim()
                  ? 'bg-[#FF8B13] text-white hover:bg-[#e0770b] shadow-xs active:scale-95'
                  : 'bg-[#FFF9ED] text-[#8B4513]/40 border border-[#FFEBB7] cursor-not-allowed'
              }`}
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>'{patient.studentName.trim() || '이름'}' 명단에 저장</span>
            </button>

            {saveSuccessMsg && (
              <span className="text-xs font-black text-[#6BCB77] bg-[#6BCB77]/10 px-2.5 py-1 rounded-lg border border-[#6BCB77]/30 flex items-center gap-1 animate-in fade-in">
                <Check className="w-3.5 h-3.5" />
                <span>{saveSuccessMsg}</span>
              </span>
            )}
          </div>
        </div>

        {/* Saved Students List / Roster Section */}
        <div className="pt-4 border-t-2 border-dashed border-[#FFEBB7]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#FF8B13]" />
              <span className="text-xs sm:text-sm font-black text-[#8B4513]">
                저장된 어린이 명단
              </span>
              <span className="text-xs font-black bg-[#FFD93D] text-[#8B4513] px-2 py-0.5 rounded-full border border-[#FF8B13]/30">
                {savedStudents.length}명
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowBatchModal(true)}
              className="text-xs font-black text-[#4D96FF] hover:text-[#3166B0] flex items-center gap-1 bg-[#4D96FF]/10 hover:bg-[#4D96FF]/20 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>명단 일괄 등록/수정</span>
            </button>
          </div>

          {savedStudents.length === 0 ? (
            <div className="bg-[#FFF9ED] rounded-2xl p-4 text-center border-2 border-dashed border-[#FFEBB7] space-y-2">
              <p className="text-xs font-bold text-[#8B4513]">
                아직 저장된 어린이 명단이 없습니다.
              </p>
              <p className="text-[11px] text-[#8B4513]/70">
                이름을 입력하고 <strong>[명단에 저장]</strong>을 누르거나, 우측 상단 <strong>[명단 일괄 등록]</strong>으로 아이들의 이름을 한 번에 등록해두면 클릭 한 번으로 간편하게 문진할 수 있어요!
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
              {savedStudents.map((name) => {
                const isSelected = patient.studentName === name;
                return (
                  <div
                    key={name}
                    onClick={() => {
                      playButtonClickSound(config.soundEnabled);
                      handleNameChange(name);
                    }}
                    className={`group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF8B13] text-white border-[#FF8B13] shadow-[0_3px_0_0_#C96500] scale-105'
                        : 'bg-[#FFF9ED] text-[#8B4513] border-[#FFEBB7] hover:border-[#FFD93D] hover:bg-[#FFD93D]/30'
                    }`}
                  >
                    <span>{name}</span>
                    <button
                      type="button"
                      title="명단에서 삭제"
                      onClick={(e) => handleDeleteSavedStudent(name, e)}
                      className={`p-0.5 rounded-full hover:bg-black/20 transition-colors opacity-70 group-hover:opacity-100 ${
                        isSelected ? 'text-white' : 'text-[#8B4513]/60 hover:text-[#E63946]'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Primary Action Button: Immediately proceed to 문진 */}
        <button
          id="btn-step1-next"
          type="button"
          onClick={handleStartNext}
          className="w-full py-4 sm:py-5 px-6 bg-[#4D96FF] hover:bg-[#3d85ee] text-white rounded-2xl font-black text-lg sm:text-xl shadow-[0_6px_0_0_#3166B0] active:translate-y-1 active:shadow-none flex items-center justify-center gap-3 transition-all cursor-pointer"
        >
          <span>이름 확인 완료! 바로 마음 문진표 작성하기 🩺</span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* Clinic Greeting Banner */}
      <div className="mt-6 p-4 bg-white border-2 border-dashed border-[#FF8B13] rounded-[24px] flex items-center gap-3 text-[#8B4513] text-xs sm:text-sm shadow-xs">
        <Sparkles className="w-5 h-5 flex-shrink-0 text-[#FF8B13]" />
        <p className="font-semibold">
          어린이 마음병원입니다. 이름을 선택하고 증상을 문진하여 따뜻한 처방전과 마음 약봉투를 조제받으세요!
        </p>
      </div>

      {/* Batch Student List Editor Modal */}
      {showBatchModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 shadow-2xl border-4 border-[#FFD93D] space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between border-b-2 border-[#FFEBB7] pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#FF8B13]" />
                <h3 className="text-base sm:text-lg font-black text-[#E63946]">
                  우리반 학생 명단 일괄 등록 📋
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBatchModal(false)}
                className="p-1 text-[#8B4513]/50 hover:text-[#8B4513] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#8B4513] font-bold">
              우리반 학생들의 이름을 쉼표(,)나 줄바꿈(엔터)으로 구분하여 입력해주세요.
            </p>

            <textarea
              rows={6}
              value={batchInput}
              onChange={(e) => setBatchInput(e.target.value)}
              placeholder="예:&#10;김하늘, 이준호, 박서연&#10;최민서, 정도윤, 한가은"
              className="w-full p-3.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] placeholder-[#8B4513]/40 focus:bg-white focus:border-[#FFD93D] focus:outline-none"
            />

            <div className="flex items-center justify-between text-xs text-[#8B4513] font-bold">
              <span>현재 등록된 학생: {savedStudents.length}명</span>
              {savedStudents.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSavedStudents([]);
                    setBatchInput('');
                    try {
                      localStorage.removeItem('heart_hospital_saved_students');
                    } catch {}
                  }}
                  className="text-[#E63946] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>명단 전체 초기화</span>
                </button>
              )}
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowBatchModal(false)}
                className="flex-1 py-3 bg-[#FFF9ED] hover:bg-[#FFEBB7]/40 text-[#8B4513] font-black rounded-xl text-xs sm:text-sm border border-[#FFEBB7] cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSaveBatch}
                className="flex-1 py-3 bg-[#4D96FF] hover:bg-[#3d85ee] text-white font-black rounded-xl text-xs sm:text-sm shadow-[0_3px_0_0_#3166B0] cursor-pointer"
              >
                명단 저장하기 ✨
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

