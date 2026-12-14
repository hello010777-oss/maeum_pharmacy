import React from 'react';
import { PatientInfo, SymptomData, HeartDiagnosis, HospitalConfig } from '../types';
import { Scissors, CheckSquare, Square } from 'lucide-react';

interface MedicineBagFoldableProps {
  patient: PatientInfo;
  symptom: SymptomData;
  diagnosis: HeartDiagnosis;
  config: HospitalConfig;
  dateStr?: string;
  prescriptionId?: string;
}

export const MedicineBagFoldable: React.FC<MedicineBagFoldableProps> = ({
  patient,
  symptom,
  diagnosis,
  config,
  prescriptionId = `RX-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}`,
}) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const pharmacyTitle = config.pharmacyName?.trim() || (config.schoolName ? `${config.schoolName} 약국` : '우리반 마음약국');
  const hospitalTitle = [config.schoolName, config.className].filter(Boolean).join(' ') || config.pharmacyName || '마음건강 클리닉';

  const worryText = diagnosis.worryDetail || symptom.detail || diagnosis.diseaseName || '마음이 속상하고 답답해요';
  const solutionText = diagnosis.solutionText || diagnosis.solutionSteps?.[0] || '내 마음을 차분히 달래주고 친구와 따뜻하게 대화하기';
  const stampText = config.stampText?.trim();
  const getMedicinePrice = (category: string, price?: number): number => {
    if (typeof price === 'number' && price >= 0) return price;
    switch (category) {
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
  const medicinePrices = diagnosis.prescriptions.map((item) => ({
    ...item,
    price: getMedicinePrice(item.category, item.price),
  }));
  const totalMedicinePrice = medicinePrices.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="w-full max-w-[285mm] mx-auto bg-white text-[#1e293b] select-none font-sans p-2 sm:p-4 print:p-0">
      
      {/* Top Guide banner for screen viewing */}
      <div className="bg-[#FFF9ED] border border-[#FFEBB7] rounded-xl px-3 py-1.5 mb-3 flex items-center justify-between text-xs font-bold text-[#8B4513] no-print no-export">
        <div className="flex items-center gap-1.5">
          <Scissors className="w-4 h-4 text-[#0072CE]" />
          <span>
            <strong>[가로 A4 약봉투 전개도]</strong> 외곽 실선을 따라 오려낸 후, 중앙선을 반으로 접고 <strong>'풀칠'</strong> 날개를 붙이면 실물 약봉투가 완성됩니다!
          </span>
        </div>
        <span className="bg-[#0072CE] text-white px-2.5 py-0.5 rounded text-[11px] font-black">
          A4 가로 인쇄 규격
        </span>
      </div>

      {/* ================= A4 LANDSCAPE ENVELOPE NET (270mm x 192mm) ================= */}
      <div id="envelope-net-print-area" className="w-[270mm] min-h-[192mm] mx-auto relative bg-white box-border print:m-0 envelope-net-print-area">
        
        {/* Upper Main Body: [Left Glue Flap (20mm)] + [Left Back Panel (125mm)] + [Right Front Panel (125mm)] */}
        <div className="flex w-full h-[174mm] relative">
          
          {/* 1. LEFT VERTICAL GLUE FLAP (20mm x 174mm with tapered corners) */}
          <div className="w-[20mm] h-[174mm] flex-shrink-0 relative">
            {/* SVG outline for trapezoid tab with crisp lines */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none" 
              viewBox="0 0 20 174" 
              preserveAspectRatio="none"
            >
              <polygon
                points="20,0 0,14 0,160 20,174"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth="1.2"
              />
            </svg>

            {/* Vertical Glue Label */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
              <span className="text-xs sm:text-sm font-black text-slate-700 tracking-widest writing-vertical">
                풀 칠
              </span>
            </div>
          </div>

          {/* 2. LEFT PANEL - BACK OF ENVELOPE (125mm x 174mm) */}
          <div className="w-[125mm] h-[174mm] flex-shrink-0 border-t-[1.2px] border-r-[1.2px] border-[#64748b] bg-white p-4 sm:p-5 flex flex-col justify-between relative box-border">
            {/* Top Back Header */}
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span className="font-mono">{prescriptionId}</span>
              <span className="font-bold text-[#0072CE]">[ 마음 약봉투 뒷면 ]</span>
            </div>

            {/* Center Area: Patient Info, Worry Detail, & Solution */}
            <div className="space-y-2.5 my-auto w-full">
              {/* Patient Info Header */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  {patient.photoUrl ? (
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-300 shadow-2xs bg-white flex-shrink-0">
                      <img
                        src={patient.photoUrl}
                        alt={patient.studentName}
                        crossOrigin="anonymous"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold">{hospitalTitle}</div>
                    <div className="text-xs sm:text-sm font-black text-slate-800">
                      {patient.studentName || '어린이'}의 마음 차트
                    </div>
                  </div>
                </div>
              </div>

              {/* 1) Child's Worry Box (고민 및 증상 내용) */}
              <div className="bg-[#FFF9ED] border border-[#FFEBB7] rounded-xl p-2.5 text-left">
                <div className="text-[10px] font-black text-[#FF8B13] flex items-center justify-between mb-1">
                  <span>💭 내가 털어놓은 마음 고민</span>
                  {symptom.category && (
                    <span className="bg-[#FF8B13]/10 text-[#FF8B13] px-1.5 py-0.2 rounded text-[9px] font-black">
                      {symptom.category}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-bold text-[#4B2C20] leading-relaxed break-keep">
                  "{worryText}"
                </p>
              </div>

              {/* 2) Solution & Prescription Box (마음 튼튼 해결방법) */}
              <div className="bg-[#EBFBEE] border border-[#B2F2BB] rounded-xl p-3 text-left space-y-1.5">
                <div className="text-[11px] font-black text-[#2B8A3E] flex items-center gap-1">
                  <span>💡 마음 튼튼 해결방법</span>
                </div>
                <p className="text-xs font-bold text-[#1E3A1E] leading-relaxed break-keep">
                  {diagnosis.solutionText || solutionText}
                </p>
                {diagnosis.empatheticComment && (
                  <p className="text-[10px] font-medium text-slate-500 pt-1.5 border-t border-[#B2F2BB]/60 leading-relaxed break-keep">
                    ❤️ {diagnosis.empatheticComment}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Stamp on Back Side (풀칠선 바로 위 중앙) */}
            {stampText && (
              <div className="flex items-center justify-center pt-1 pb-0.5">
                <div 
                  id="medicine-bag-official-stamp"
                  className="w-13 h-13 sm:w-14 sm:h-14 rounded-full border-2 border-[#0072CE] p-0.5 bg-[#0072CE]/5 text-[#0072CE] shadow-[0_0_0_1px_rgba(0,114,206,0.15)] flex items-center justify-center select-none -rotate-2"
                  title="조제자 직인"
                >
                  <div className="w-full h-full rounded-full border border-dashed border-[#0072CE]/60 flex items-center justify-center text-center p-1">
                    <span className="text-[10px] sm:text-[11px] font-black text-[#0072CE] leading-tight break-keep">
                      {stampText}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. RIGHT PANEL - FRONT OF ENVELOPE (125mm x 174mm) */}
          <div className="w-[125mm] h-[174mm] flex-shrink-0 border-t-[1.2px] border-r-[1.2px] border-b-[1.2px] border-[#64748b] bg-white p-4 sm:p-5 flex flex-col justify-between relative box-border">
            
            {/* 1) Top Pharmacy Cross, Title & Receipt */}
            <div className="grid grid-cols-[1fr_42mm] gap-2 items-start pt-0.5">
              <div className="text-center">
                {/* Blue Medical Cross with '약' */}
                <div className="inline-flex items-center justify-center mb-0.5">
                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <div className="absolute w-2.5 h-8 bg-[#0072CE]" />
                    <div className="absolute w-8 h-2.5 bg-[#0072CE]" />
                    <span className="relative z-10 text-xs font-black text-white leading-none">
                      약
                    </span>
                  </div>
                </div>

                {/* Big Bold Title: 내복약 */}
                <h1 className="text-2xl sm:text-3xl font-black text-[#0072CE] tracking-[0.25em] pl-[0.25em] my-0.5">
                  내 복 약
                </h1>
              </div>

              <div className="border-2 border-[#19A7B8] bg-[#E9FCFF] text-[#075E68] text-[8.5px] leading-tight shadow-xs">
                <div className="bg-[#19A7B8] text-white text-center font-black py-0.5">
                  약제비 계산서·영수증
                </div>
                <div className="p-1 space-y-0.5">
                  <div className="flex justify-between border-b border-[#19A7B8]/40 pb-0.5">
                    <span className="font-black">영수증번호</span>
                    <span>{prescriptionId.replace('RX-', '')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>환자</span>
                    <span className="font-black truncate max-w-[23mm]">{patient.studentName || '어린이'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>조제일</span>
                    <span>{year}.{month}.{day}</span>
                  </div>
                  <div className="border-t border-[#19A7B8]/40 pt-0.5 space-y-0.5">
                    {medicinePrices.slice(0, 3).map((item, idx) => (
                      <div key={item.id || idx} className="flex justify-between gap-1">
                        <span className="truncate max-w-[23mm]">{item.name}</span>
                        <span className="font-black flex-shrink-0">{formatPrice(item.price)}</span>
                      </div>
                    ))}
                    {medicinePrices.length > 3 && (
                      <div className="text-right font-bold text-[#075E68]/80">
                        외 {medicinePrices.length - 3}종
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between border-t-2 border-[#19A7B8] pt-0.5 text-[10px]">
                    <span className="font-black">합계</span>
                    <span className="font-black">{formatPrice(totalMedicinePrice)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2) Patient Name Underline & Worry Badge on Front */}
            <div className="space-y-1">
              <div className="px-2 flex items-baseline justify-end gap-1.5 border-b-2 border-[#0072CE] pb-0.5">
                <span className="text-base sm:text-lg font-black text-slate-800 tracking-wider">
                  {patient.studentName || '어린이'}
                </span>
                <span className="text-sm font-black text-[#0072CE]">
                  님
                </span>
              </div>

              {/* Front Worry / Indication summary banner */}
              <div className="bg-[#0072CE]/5 border border-[#0072CE]/30 rounded-md px-2 py-0.8 flex items-center justify-between text-[10px]">
                <span className="font-black text-[#0072CE] flex-shrink-0">[ 고민 / 증상 ]</span>
                <span className="font-bold text-slate-700 truncate text-right pl-1">
                  {diagnosis.diseaseName || worryText}
                </span>
              </div>
            </div>

            {/* 3) Blue Usage & Dosage Box (용법 박스) */}
            <div className="border-2 border-[#0072CE] rounded-lg p-2.5 my-0.5 relative bg-white">
              {/* Top Badge: [용법] */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#0072CE] text-white text-[11px] font-black px-3 py-0.2 rounded shadow-2xs tracking-widest leading-normal">
                용 법
              </div>

              {/* Dosage line: 1일 [ 3 ] 회 [ 3 ] 일분 */}
              <div className="flex items-center justify-between text-xs font-black text-slate-800 mt-0.5 mb-1.5 px-1">
                <div className="flex items-center gap-1.5">
                  <span>1일</span>
                  <span className="inline-block border-b-2 border-slate-700 min-w-[24px] text-center text-[#0072CE] font-black">
                    3
                  </span>
                  <span>회</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block border-b-2 border-slate-700 min-w-[24px] text-center text-[#0072CE] font-black">
                    3
                  </span>
                  <span>일분</span>
                </div>
              </div>

              {/* Checkboxes Row 1: 식후 30분, 식전 30분, 식후 즉시 */}
              <div className="grid grid-cols-3 gap-1 text-[10px] sm:text-[11px] font-bold text-slate-700 mb-1">
                <label className="flex items-center gap-1">
                  <CheckSquare className="w-3 h-3 text-[#0072CE] flex-shrink-0" />
                  <span>식후 30분</span>
                </label>
                <label className="flex items-center gap-1">
                  <Square className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span>식전 30분</span>
                </label>
                <label className="flex items-center gap-1">
                  <Square className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span>식후 즉시</span>
                </label>
              </div>

              {/* Checkboxes Row 2: 자기전, 시간마다 */}
              <div className="grid grid-cols-2 gap-1 text-[10px] sm:text-[11px] font-bold text-slate-700 mb-1">
                <label className="flex items-center gap-1">
                  <Square className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span>자기전</span>
                </label>
                <label className="flex items-center gap-1">
                  <Square className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  <span>
                    <span className="inline-block border-b border-slate-400 w-4 mx-0.5"></span> 시간마다
                  </span>
                </label>
              </div>

              {/* Checkboxes Row 3: 아침·점심·저녁 표시대로 복용 */}
              <div className="text-[10px] sm:text-[11px] font-bold text-slate-700 mb-1">
                <label className="flex items-center gap-1">
                  <CheckSquare className="w-3 h-3 text-[#0072CE] flex-shrink-0" />
                  <span>아침 · 점심 · 저녁 표시대로 복용</span>
                </label>
              </div>

              {/* Prescriptions inside usage box */}
              {diagnosis.prescriptions && diagnosis.prescriptions.length > 0 && (
                <div className="border-t border-[#0072CE]/30 pt-1 mt-1 space-y-1">
                  <div className="text-[9px] font-black text-[#0072CE] flex items-center justify-between">
                    <span>[ 💊 특효약 처방 및 복용법 ]</span>
                    <span className="text-[8px] text-slate-500 font-bold">1회 분량 준수</span>
                  </div>
                  <div className="space-y-1">
                    {medicinePrices.slice(0, 3).map((p, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0072CE]/5 px-1.5 py-1 rounded border border-[#0072CE]/20 text-[9.5px] space-y-0.5 text-left"
                      >
                        <div className="flex items-center justify-between font-black text-slate-800">
                          <div className="flex items-center gap-1">
                            <span className="text-[#0072CE]">💊</span>
                            <span className="truncate max-w-[50mm]">{p.name}</span>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-[9px] font-black text-[#0072CE]">
                              {p.dosage || '1회 1정'}
                            </div>
                            <div className="text-[8px] font-black text-[#E63946]">
                              {formatPrice(p.price)}
                            </div>
                          </div>
                        </div>
                        {p.usage && (
                          <div className="text-[8.5px] text-slate-600 font-bold pl-3.5 leading-tight break-keep">
                            ▶ {p.usage}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4) Date */}
            <div className="text-center text-[11px] sm:text-xs font-bold text-slate-700 my-0.5">
              <span className="tracking-widest font-mono">
                {year} 년 &nbsp;&nbsp; {month} 월 &nbsp;&nbsp; {day} 일
              </span>
            </div>

            {/* 5) Pharmacy Name */}
            <div className="text-center pb-0.5">
              <h2 className="text-xl sm:text-2xl font-black text-[#0072CE] tracking-[0.3em] pl-[0.3em]">
                {pharmacyTitle}
              </h2>
            </div>
          </div>
        </div>

        {/* Lower Row: [Bottom Glue Flap under Left Panel (125mm x 18mm)] */}
        <div className="w-full flex h-[18mm]">
          {/* Empty space under left vertical glue flap (20mm) */}
          <div className="w-[20mm] h-[18mm] flex-shrink-0" />

          {/* Bottom Glue Flap under Left Panel (125mm x 18mm with tapered cuts) */}
          <div className="w-[125mm] h-[18mm] flex-shrink-0 relative">
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none" 
              viewBox="0 0 125 18" 
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 14,18 111,18 125,0"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <span className="text-xs sm:text-sm font-black text-slate-700 tracking-widest">
                풀 칠
              </span>
            </div>
          </div>

          {/* Empty space under right front panel (125mm) */}
          <div className="w-[125mm] h-[18mm] flex-shrink-0" />
        </div>

      </div>
    </div>
  );
};
