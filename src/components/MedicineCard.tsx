import React from 'react';
import { PatientInfo, SymptomData, HeartDiagnosis, HospitalConfig } from '../types';
import { Heart, Pill, Sparkles, Smile } from 'lucide-react';

interface MedicineCardProps {
  patient: PatientInfo;
  symptom: SymptomData;
  diagnosis: HeartDiagnosis;
  config: HospitalConfig;
  dateStr?: string;
  prescriptionId?: string;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({
  patient,
  symptom,
  diagnosis,
  config,
  dateStr = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
  prescriptionId = `CARD-${Date.now().toString().slice(-6)}`,
}) => {
  return (
    <div id="prescription-card-print-area" className="w-full max-w-md mx-auto bg-white rounded-3xl p-6 border-4 border-[#FFD93D] shadow-xl text-[#4B2C20] font-sans space-y-4 prescription-card-print-area">
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-[#FFEBB7] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-[#E63946] text-white rounded-2xl flex items-center justify-center font-black shadow-xs">
            <Heart className="w-5 h-5 fill-white text-white" />
          </div>
          <div>
            <span className="text-[10px] font-black text-[#FF8B13] bg-[#FFF9ED] px-2 py-0.5 rounded-full border border-[#FFEBB7]">
              {[config.schoolName, config.className].filter(Boolean).join(' ') || '마음건강 클리닉'}
            </span>
            <h3 className="text-base font-black text-[#4B2C20]">
              {config.pharmacyName || config.hospitalName || '우리반 마음약국'}
            </h3>
          </div>
        </div>
        <div className="text-right text-[10px] font-mono text-[#8B4513] font-bold">
          {prescriptionId}
        </div>
      </div>

      {/* Patient Profile */}
      <div className="flex items-center gap-4 bg-[#FFF9ED] p-3.5 rounded-2xl border-2 border-[#FFEBB7]">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#FFD93D] bg-white flex-shrink-0 flex items-center justify-center shadow-xs">
          {patient.photoUrl ? (
            <img 
              src={patient.photoUrl} 
              alt="Patient" 
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          ) : (
            <Smile className="w-8 h-8 text-[#FF8B13]" />
          )}
        </div>
        <div className="space-y-0.5 flex-1">
          <div className="text-base font-black text-[#4B2C20]">
            {patient.studentName || '어린이'} <span className="text-xs font-bold text-[#8B4513]">귀하</span>
          </div>
          <div className="text-xs text-[#E63946] font-black">
            진단: {diagnosis.diseaseName}
          </div>
          <div className="text-[10px] text-[#8B4513] font-bold flex items-center justify-between">
            <span>조제일: {dateStr} / 약사: {config.doctorTeacherName}</span>
            {config.stampText && (
              <span className="border border-[#DC2626] rounded px-1.5 py-0.2 text-[#DC2626] font-black text-[9px] bg-red-50/50 select-none">
                {config.stampText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Worry & Solution */}
      <div className="space-y-2">
        <div className="p-2.5 bg-[#FFF4E6] border border-[#FFD8A8] rounded-2xl text-xs space-y-1">
          <div className="font-black text-[#D9480F] flex items-center gap-1">
            <span>💭 나의 고민:</span>
          </div>
          <p className="font-bold text-[#4B2C20] leading-snug">
            "{diagnosis.worryDetail || symptom.detail || diagnosis.diseaseName}"
          </p>
        </div>

        <div className="p-2.5 bg-[#EBFBEE] border border-[#B2F2BB] rounded-2xl text-xs space-y-1">
          <div className="font-black text-[#2B8A3E] flex items-center gap-1">
            <span>💡 마음 튼튼 해결방법:</span>
          </div>
          <p className="font-bold text-[#2B8A3E] leading-snug">
            "{diagnosis.solutionText || diagnosis.solutionSteps?.[0] || '내 마음을 잘 보살피고 씩씩하게 웃기'}"
          </p>
        </div>
      </div>

      {/* Prescriptions */}
      <div className="space-y-2">
        <div className="text-xs font-black text-[#8B4513] flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Pill className="w-3.5 h-3.5 text-[#3B9646]" />
            <span>맞춤 특효약 및 복용법</span>
          </span>
          <span className="text-[10px] text-[#8B4513] font-bold">1회 분량 준수</span>
        </div>
        <div className="space-y-1.5">
          {diagnosis.prescriptions.map((p, idx) => (
            <div key={idx} className="p-2.5 bg-[#6BCB77]/10 border border-[#6BCB77]/30 rounded-xl text-xs flex items-center justify-between gap-2">
              <div className="flex items-start gap-2">
                <span className="font-black text-[#3B9646]">{idx + 1}.</span>
                <div>
                  <div className="font-black text-[#4B2C20]">{p.name}</div>
                  <div className="text-[11px] text-[#8B4513] font-bold">{p.usage}</div>
                </div>
              </div>
              <span className="text-[10px] font-black text-[#E63946] bg-white px-2 py-0.5 rounded-md border border-[#FFEBB7] flex-shrink-0">
                {p.dosage || '1회 1정'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
