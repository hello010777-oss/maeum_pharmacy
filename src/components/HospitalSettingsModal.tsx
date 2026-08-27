import React, { useState } from 'react';
import { HospitalConfig } from '../types';
import { Settings, X, Save, School, User, Heart, Check, Volume2, Users, Trash2, Plus } from 'lucide-react';
import { playButtonClickSound } from '../utils/audio';

interface HospitalSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: HospitalConfig;
  setConfig: React.Dispatch<React.SetStateAction<HospitalConfig>>;
  savedStudents?: string[];
  setSavedStudents?: React.Dispatch<React.SetStateAction<string[]>>;
}

export const HospitalSettingsModal: React.FC<HospitalSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  setConfig,
  savedStudents = [],
  setSavedStudents,
}) => {
  const [formData, setFormData] = useState<HospitalConfig>({ ...config });
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [newStudentInput, setNewStudentInput] = useState<string>('');

  if (!isOpen) return null;

  const handleAddStudent = () => {
    if (!newStudentInput.trim() || !setSavedStudents) return;
    const names = newStudentInput
      .split(/[\n,]+/)
      .map((n) => n.trim())
      .filter((n) => n.length > 0);
    const updated = Array.from(new Set([...savedStudents, ...names]));
    setSavedStudents(updated);
    try {
      localStorage.setItem('heart_hospital_saved_students', JSON.stringify(updated));
    } catch {}
    setNewStudentInput('');
  };

  const handleRemoveStudent = (nameToRemove: string) => {
    if (!setSavedStudents) return;
    const updated = savedStudents.filter((n) => n !== nameToRemove);
    setSavedStudents(updated);
    try {
      localStorage.setItem('heart_hospital_saved_students', JSON.stringify(updated));
    } catch {}
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    playButtonClickSound(config.soundEnabled);
    setConfig(formData);
    // Save to local storage for persistence across reloads
    try {
      localStorage.setItem('heart_hospital_config', JSON.stringify(formData));
    } catch {}
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-[#FFD93D] relative space-y-6 animate-in fade-in zoom-in duration-150 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#8B4513]/50 hover:text-[#8B4513] hover:bg-[#FFF9ED] rounded-xl transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFD93D]/30 text-[#FF8B13] flex items-center justify-center font-black border border-[#FFEBB7]">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#E63946] tracking-tight">
              우리반 마음병원 설정 ⚙️
            </h3>
            <p className="text-xs text-[#8B4513] font-bold">
              약봉투와 처방전에 인쇄될 학급 및 선생님 정보를 설정합니다.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-[#8B4513] mb-1 flex items-center gap-1">
                <School className="w-3.5 h-3.5 text-[#FF8B13]" />
                <span>학교 / 기관명</span>
              </label>
              <input
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                placeholder="예: 우리학교 또는 소속 기관 (선택)"
                className="w-full px-3.5 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] focus:bg-white focus:border-[#FFD93D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-[#8B4513] mb-1">
                학급 / 반 이름
              </label>
              <input
                type="text"
                value={formData.className}
                onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                placeholder="예: 3학년 2반, 햇살반"
                className="w-full px-3.5 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] focus:bg-white focus:border-[#FFD93D] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-[#8B4513] mb-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#E63946]" />
                <span>담당 약사 / 선생님 성함</span>
              </label>
              <input
                type="text"
                value={formData.doctorTeacherName}
                onChange={(e) => setFormData({ ...formData, doctorTeacherName: e.target.value })}
                placeholder="예: 참사랑 선생님"
                className="w-full px-3.5 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] focus:bg-white focus:border-[#FFD93D] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-black text-[#8B4513] mb-1">
                도장 / 직인 텍스트
              </label>
              <input
                type="text"
                value={formData.stampText}
                onChange={(e) => setFormData({ ...formData, stampText: e.target.value })}
                placeholder="예: 참사랑 조제인"
                className="w-full px-3.5 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] focus:bg-white focus:border-[#FFD93D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#8B4513] mb-1">
              마음 약국 상호명
            </label>
            <input
              type="text"
              value={formData.pharmacyName}
              onChange={(e) => setFormData({ ...formData, pharmacyName: e.target.value })}
              placeholder="예: 행복가득 마음약국"
              className="w-full px-3.5 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] focus:bg-white focus:border-[#FFD93D] focus:outline-none"
            />
          </div>

          {/* Student Roster Section in Settings */}
          {setSavedStudents && (
            <div className="p-4 bg-[#FFF9ED] rounded-2xl border-2 border-[#FFEBB7] space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-[#8B4513] flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#FF8B13]" />
                  <span>우리반 학생 명단 ({savedStudents.length}명)</span>
                </label>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStudentInput}
                  onChange={(e) => setNewStudentInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddStudent();
                    }
                  }}
                  placeholder="학생 이름 입력 (쉼표로 구분 가능)"
                  className="flex-1 px-3 py-1.5 bg-white border border-[#FFEBB7] rounded-xl text-xs font-bold text-[#4B2C20] focus:outline-none focus:border-[#FFD93D]"
                />
                <button
                  type="button"
                  onClick={handleAddStudent}
                  className="px-3 py-1.5 bg-[#FF8B13] text-white rounded-xl text-xs font-black hover:bg-[#e0770b] cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>추가</span>
                </button>
              </div>

              {savedStudents.length > 0 && (
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1 bg-white/70 rounded-xl border border-[#FFEBB7]">
                  {savedStudents.map((st) => (
                    <span
                      key={st}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFF9ED] border border-[#FFEBB7] rounded-lg text-xs font-bold text-[#8B4513]"
                    >
                      {st}
                      <button
                        type="button"
                        onClick={() => handleRemoveStudent(st)}
                        className="text-[#E63946] hover:bg-rose-100 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sound & Voice TTS Options */}
          <div className="p-4 bg-[#FFF9ED] rounded-2xl border-2 border-[#FFEBB7] space-y-3">
            <label className="text-xs font-black text-[#8B4513] flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-[#FF8B13]" />
              <span>오디오 및 안내 음성 설정</span>
            </label>
            <div className="flex items-center justify-between text-xs font-bold text-[#4B2C20]">
              <span>효과음 (찰칵 셔터소리, 접수 벨소리)</span>
              <input
                type="checkbox"
                checked={formData.soundEnabled}
                onChange={(e) => setFormData({ ...formData, soundEnabled: e.target.checked })}
                className="w-4 h-4 text-[#4D96FF] rounded cursor-pointer"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-[#4B2C20]">
              <span>아이들을 위한 처방전 음성 낭독 (TTS)</span>
              <input
                type="checkbox"
                checked={formData.voiceTtsEnabled}
                onChange={(e) => setFormData({ ...formData, voiceTtsEnabled: e.target.checked })}
                className="w-4 h-4 text-[#4D96FF] rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#4D96FF] hover:bg-[#3d85ee] text-white font-black rounded-2xl shadow-[0_4px_0_0_#3166B0] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {savedSuccess ? (
              <>
                <Check className="w-5 h-5 text-white" />
                <span>설정이 저장되었습니다!</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>설정 저장하기</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
