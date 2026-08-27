import React, { useState } from 'react';
import { HeartRecord, HospitalConfig } from '../types';
import { 
  ClipboardList, 
  Search, 
  Printer, 
  Heart, 
  CheckCircle2, 
  Trash2, 
  Smile, 
  Calendar,
  Sparkles,
  ExternalLink,
  Award,
  AlertTriangle,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playButtonClickSound, playCelebrationSound } from '../utils/audio';

interface ClassHistoryProps {
  records: HeartRecord[];
  setRecords: React.Dispatch<React.SetStateAction<HeartRecord[]>>;
  onSelectRecordToView: (record: HeartRecord) => void;
  config: HospitalConfig;
}

export const ClassHistory: React.FC<ClassHistoryProps> = ({
  records,
  setRecords,
  onSelectRecordToView,
  config,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [recordToDelete, setRecordToDelete] = useState<HeartRecord | null>(null);

  const filteredRecords = records.filter((rec) => {
    const matchName = rec.patient.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.diagnosis.diseaseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'all' || rec.status === filterStatus;
    return matchName && matchStatus;
  });

  const handleToggleCured = (id: string) => {
    playCelebrationSound(config.soundEnabled);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#22c55e', '#ec4899', '#3b82f6'],
    });

    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: r.status === 'cured' ? 'prescribed' : 'cured' }
          : r
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!recordToDelete) return;
    playButtonClickSound(config.soundEnabled);
    setRecords((prev) => prev.filter((r) => r.id !== recordToDelete.id));
    setRecordToDelete(null);
  };

  const curedCount = records.filter((r) => r.status === 'cured').length;

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-8 px-4 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#FF8B13] bg-white px-3 py-1 rounded-full border border-[#FFEBB7] shadow-xs">
              {config.className} 진료 차트
            </span>
            <span className="text-xs text-[#8B4513] font-bold">총 {records.length}건 발급</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#E63946] tracking-tight mt-1 flex items-center gap-2">
            <span>우리반 마음 진료 기록부</span>
            <ClipboardList className="w-7 h-7 text-[#FF8B13]" />
          </h2>
        </div>

        {/* Stats Chips */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-white p-3.5 rounded-2xl border-2 border-[#FFEBB7] shadow-xs flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFD93D]/30 text-[#E63946] flex items-center justify-center font-black">
              <Heart className="w-5 h-5 fill-[#E63946] text-[#E63946]" />
            </div>
            <div>
              <div className="text-[11px] text-[#8B4513] font-black">발행된 마음약</div>
              <div className="text-lg font-black text-[#4B2C20]">{records.length}개</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border-2 border-[#FFEBB7] shadow-xs flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#6BCB77]/20 text-[#3B9646] flex items-center justify-center font-black">
              <Award className="w-5 h-5 text-[#6BCB77]" />
            </div>
            <div>
              <div className="text-[11px] text-[#8B4513] font-black">완치 도장</div>
              <div className="text-lg font-black text-[#3B9646]">{curedCount}명</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border-2 border-[#FFEBB7] shadow-xs mb-6 flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#8B4513]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="학생 이름 또는 마음 병명으로 검색..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FFF9ED] border-2 border-[#FFEBB7] rounded-xl text-sm font-bold text-[#4B2C20] placeholder-[#8B4513]/40 focus:bg-white focus:border-[#FFD93D] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {[
            { key: 'all', label: '전체 보기' },
            { key: 'cured', label: '완치됨 ❤️' },
            { key: 'prescribed', label: '복약 중 💊' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                setFilterStatus(tab.key);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                filterStatus === tab.key
                  ? 'bg-[#4D96FF] text-white shadow-[0_3px_0_0_#3166B0]'
                  : 'bg-[#FFF9ED] text-[#8B4513] border border-[#FFEBB7] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Records Grid */}
      {filteredRecords.length === 0 ? (
        <div className="bg-white rounded-[32px] p-12 text-center border-4 border-[#FFD93D] shadow-md space-y-3">
          <div className="w-16 h-16 bg-[#FFF9ED] text-[#FF8B13] rounded-full flex items-center justify-center mx-auto border-2 border-[#FFEBB7]">
            <Smile className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-[#4B2C20]">진료 기록이 없습니다</h3>
          <p className="text-xs sm:text-sm text-[#8B4513] font-bold max-w-sm mx-auto">
            키오스크에서 아이들의 마음을 진단하고 약봉투를 조제하면 이곳에 차곡차곡 보관됩니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecords.map((rec) => {
            const isCured = rec.status === 'cured';
            return (
              <div
                key={rec.id}
                className={`bg-white rounded-3xl p-5 border-3 transition-all hover:shadow-lg flex flex-col justify-between space-y-4 ${
                  isCured
                    ? 'border-[#6BCB77] bg-[#6BCB77]/5'
                    : 'border-[#FFEBB7] hover:border-[#FFD93D]'
                }`}
              >
                {/* Card Top */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#FFD93D] bg-[#FFF9ED] flex-shrink-0 shadow-xs flex items-center justify-center">
                      {rec.patient.photoUrl ? (
                        <img
                          src={rec.patient.photoUrl}
                          alt={rec.patient.studentName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Smile className="w-7 h-7 text-[#FF8B13]" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-black text-[#4B2C20]">
                          {rec.patient.studentName}
                        </span>
                        {rec.patient.studentNumber && (
                          <span className="text-xs text-[#8B4513] font-bold">
                            ({rec.patient.studentNumber})
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-black text-[#E63946] line-clamp-1">
                        {rec.diagnosis.diseaseName}
                      </div>
                      <div className="text-[10px] text-[#8B4513]/70 font-bold flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(rec.createdAt).toLocaleDateString('ko-KR')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <button
                    type="button"
                    onClick={() => handleToggleCured(rec.id)}
                    title="클릭하여 완치 상태 변경"
                    className={`px-3 py-1 rounded-full text-[11px] font-black border-2 transition-transform active:scale-95 flex items-center gap-1 cursor-pointer ${
                      isCured
                        ? 'bg-[#6BCB77] text-white border-[#3B9646] shadow-xs'
                        : 'bg-[#FFD93D]/30 text-[#8B4513] border-[#FFD93D] hover:bg-[#FFD93D]/50'
                    }`}
                  >
                    {isCured ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>완치됨 ❤️</span>
                      </>
                    ) : (
                      <>
                        <span>복약 중 💊</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Symptom Detail & Slogan */}
                <div className="bg-[#FFF9ED] p-3.5 rounded-2xl border border-[#FFEBB7] text-xs space-y-1.5 font-bold">
                  <div className="text-[#8B4513] line-clamp-2">
                    <strong className="text-[#4B2C20]">증상:</strong> "{rec.symptom.detail}"
                  </div>
                  <div className="text-[11px] text-[#FF8B13] font-black line-clamp-1">
                    ✨ {rec.diagnosis.cheerSlogan}
                  </div>
                </div>

                {/* Prescription Items count preview */}
                <div className="text-[11px] text-[#8B4513] font-bold flex items-center justify-between border-t border-[#FFEBB7] pt-3">
                  <span>처방약 {rec.diagnosis.prescriptions.length}종 조제</span>
                  <span>아픔 정도: {rec.symptom.painLevel}단계</span>
                </div>

                {/* Actions Footer */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playButtonClickSound(config.soundEnabled);
                      onSelectRecordToView(rec);
                    }}
                    className="flex-1 py-2.5 px-3 bg-[#FF8B13] hover:bg-[#e0770a] text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-[0_3px_0_0_#B85C00] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                  >
                    <span>✂️ 약봉투 인쇄로 이동</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playButtonClickSound(config.soundEnabled);
                      setRecordToDelete(rec);
                    }}
                    title="기록 삭제"
                    className="p-2.5 text-[#8B4513]/50 hover:text-[#E63946] hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {recordToDelete && (
        <div 
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setRecordToDelete(null)}
        >
          <div
            className="bg-white rounded-[28px] max-w-sm w-full p-6 border-4 border-[#FFEBB7] shadow-2xl space-y-4 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-[#E63946] flex items-center justify-center">
                <Trash2 className="w-6 h-6" />
              </div>
              <button
                type="button"
                onClick={() => setRecordToDelete(null)}
                className="w-8 h-8 rounded-full bg-[#FFF9ED] text-[#8B4513] hover:bg-[#FFEBB7] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-[#4B2C20]">
                진료 기록을 삭제하시겠습니까?
              </h3>
              <p className="text-xs text-[#8B4513] leading-relaxed">
                <strong className="text-[#E63946]">{recordToDelete.patient.studentName}</strong> 친구의{' '}
                <span className="font-bold">'{recordToDelete.diagnosis.diseaseName}'</span> 진료 기록이 목록에서 완전히 삭제됩니다.
              </p>
            </div>

            <div className="bg-[#FFF9ED] p-3 rounded-xl border border-[#FFEBB7] text-[11px] text-[#8B4513] font-bold">
              <div>📅 진료일: {new Date(recordToDelete.createdAt).toLocaleDateString('ko-KR')}</div>
              <div>💊 처방약: {recordToDelete.diagnosis.prescriptions.map(p => p.name).join(', ')}</div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRecordToDelete(null)}
                className="flex-1 py-3 bg-[#FFF9ED] hover:bg-[#FFEBB7]/40 text-[#8B4513] font-black rounded-xl text-xs sm:text-sm border border-[#FFEBB7] cursor-pointer transition-all"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-3 bg-[#E63946] hover:bg-[#d02835] text-white font-black rounded-xl text-xs sm:text-sm shadow-[0_3px_0_0_#A8202B] active:translate-y-0.5 active:shadow-none cursor-pointer transition-all"
              >
                삭제하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
