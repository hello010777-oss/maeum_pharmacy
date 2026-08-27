/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  PatientInfo, 
  SymptomData, 
  HeartDiagnosis, 
  HospitalConfig, 
  HeartRecord 
} from './types';
import { DEFAULT_HOSPITAL_CONFIG, SYMPTOM_PRESETS, createDiagnosisFromSymptom } from './constants/presets';
import { Navbar } from './components/Navbar';
import { KioskStep1Patient } from './components/KioskStep1Patient';
import { KioskStep3Symptom } from './components/KioskStep3Symptom';
import { KioskStep4Prescription } from './components/KioskStep4Prescription';
import { MedicineBagFoldable } from './components/MedicineBagFoldable';
import { MedicineCard } from './components/MedicineCard';
import { ClassHistory } from './components/ClassHistory';
import { HospitalSettingsModal } from './components/HospitalSettingsModal';
import { 
  HeartHandshake, 
  HeartCrack, 
  Pill, 
  Sparkles, 
  Download, 
  ArrowLeft
} from 'lucide-react';
import { downloadElementAsImage } from './utils/imageExport';
import {
  playButtonClickSound,
  playClinicBellSound,
  playCelebrationSound,
  stopSpeaking,
} from './utils/audio';

const INITIAL_PATIENT: PatientInfo = {
  id: `patient-${Date.now()}`,
  studentName: '',
  gender: 'neutral',
  studentNumber: '',
  photoUrl: null,
  photoFilter: 'normal',
  stickerOverlay: 'stethoscope',
};

const INITIAL_SYMPTOM: SymptomData = {
  category: SYMPTOM_PRESETS[0].title,
  categoryIcon: SYMPTOM_PRESETS[0].emoji,
  detail: SYMPTOM_PRESETS[0].defaultDetail,
  painLevel: 3,
  tags: ['친구', '화해'],
  createdAt: new Date().toISOString(),
};

const INITIAL_DIAGNOSIS: HeartDiagnosis = {
  diseaseName: '친구생각 퐁퐁증',
  worryDetail: '친구와 사소한 일로 다퉈서 마음이 아파요.',
  solutionText: '친구에게 먼저 따뜻한 눈빛으로 인사하고 차분하게 대화 나누기 ✨',
  empatheticComment: '친구랑 사소한 일로 다퉈서 마음이 많이 아팠겠구나! 괜찮아, 네 잘못이 아니야.',
  prescriptions: [
    {
      id: 'pres-1',
      name: '화해 쑥쑥 비타민 사탕 1정',
      category: 'candy',
      usage: '친구에게 "미안해, 같이 놀자!"라고 먼저 말하고 달콤하게 섭취',
      timing: '쉬는 시간 즉시',
      dosage: '1회 1정',
    },
    {
      id: 'pres-2',
      name: '따뜻한 눈맞춤 하이파이브 3회',
      category: 'action',
      usage: '친구와 눈을 마주치며 방긋 웃고 손바닥 짝 마주치기',
      timing: '하교 전까지',
      dosage: '1일 3회',
    },
    {
      id: 'pres-3',
      name: '용기 솔솔 마음밴드 부착',
      category: 'hug',
      usage: '선생님께 "속상했어요" 털어놓고 따뜻한 포옹 받기',
      timing: '필요시 수시로',
      dosage: '1회',
    },
  ],
  solutionSteps: [
    '친구에게 먼저 따뜻한 눈빛으로 인사하고 차분하게 대화 나누기 ✨',
  ],
  cheerSlogan: '오늘의 아픔은 내일 더 큰 웃음으로 피어날 거야! ✨',
  teacherNote: '언제나 너의 편이 되어줄게. 힘내렴! 사랑해 ❤️',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'kiosk' | 'studio' | 'history'>('kiosk');
  const [kioskStep, setKioskStep] = useState<1 | 2 | 3>(1);

  // Core App State
  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT);
  const [symptom, setSymptom] = useState<SymptomData>(INITIAL_SYMPTOM);
  const [diagnosis, setDiagnosis] = useState<HeartDiagnosis>(INITIAL_DIAGNOSIS);
  const [config, setConfig] = useState<HospitalConfig>(DEFAULT_HOSPITAL_CONFIG);
  const [records, setRecords] = useState<HeartRecord[]>([]);
  const [savedStudents, setSavedStudents] = useState<string[]>([]);

  // Modals & UI State
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [studioTemplateType, setStudioTemplateType] = useState<'foldable-envelope' | 'prescription-card'>('foldable-envelope');
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  // Load from local storage
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('heart_hospital_config');
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        if (parsed.schoolName === '꿈사랑초등학교') {
          parsed.schoolName = '';
        }
        setConfig(parsed);
      }
      const savedRecords = localStorage.getItem('heart_hospital_records');
      if (savedRecords) {
        setRecords(JSON.parse(savedRecords));
      }
      const roster = localStorage.getItem('heart_hospital_saved_students');
      if (roster) {
        setSavedStudents(JSON.parse(roster));
      }
    } catch {}
  }, []);

  // Save config to local storage
  useEffect(() => {
    try {
      localStorage.setItem('heart_hospital_config', JSON.stringify(config));
    } catch {}
  }, [config]);

  // Save records to local storage
  useEffect(() => {
    try {
      localStorage.setItem('heart_hospital_records', JSON.stringify(records));
    } catch {}
  }, [records]);

  // Start new patient
  const handleNewPatient = () => {
    playClinicBellSound(config.soundEnabled);
    setPatient({
      ...INITIAL_PATIENT,
      id: `patient-${Date.now()}`,
    });
    setSymptom(INITIAL_SYMPTOM);
    setDiagnosis(INITIAL_DIAGNOSIS);
    setKioskStep(1);
    setActiveTab('kiosk');
  };

  // Save current record to class history
  const handleSaveRecord = () => {
    const newRecord: HeartRecord = {
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString(),
      patient,
      symptom,
      diagnosis,
      status: 'prescribed',
      classConfig: config,
    };

    setRecords((prev) => [newRecord, ...prev]);
    playCelebrationSound(config.soundEnabled);
    alert('🎉 진료 차트가 우리반 진료 기록부에 안전하게 저장되었습니다!');
    setActiveTab('history');
  };

  // View past record in 약봉투 인쇄 tab
  const handleSelectRecordToView = (rec: HeartRecord) => {
    setPatient(rec.patient);
    setSymptom(rec.symptom);
    setDiagnosis(rec.diagnosis);
    setActiveTab('studio');
  };

  // Studio direct PNG download
  const handleStudioDownload = async () => {
    const el = document.getElementById('studio-canvas-target');
    if (!el) return;
    setIsDownloading(true);
    try {
      const safeName = (patient.studentName || '마음약봉투').replace(/[\s/\\:*?"<>|]/g, '_');
      const fileName = `마음약봉투_${safeName}_${new Date().toISOString().slice(0, 10)}.png`;
      const res = await downloadElementAsImage(el, fileName, {
        pixelRatio: 2.5,
        backgroundColor: '#ffffff',
      });
      if (res.success) {
        alert('🎉 마음약봉투 고화질 이미지가 성공적으로 다운로드되었습니다!');
      } else {
        alert('이미지 저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
      }
    } catch (e) {
      console.error(e);
      alert('이미지 저장 중 오류가 발생했습니다.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9ED] text-[#4B2C20] font-sans">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        config={config}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNewPatient={handleNewPatient}
        onToggleSound={() =>
          setConfig((prev) => {
            const nextSoundState = !prev.soundEnabled;
            if (!nextSoundState) {
              stopSpeaking();
            }
            return {
              ...prev,
              soundEnabled: nextSoundState,
              voiceTtsEnabled: nextSoundState ? prev.voiceTtsEnabled : false,
            };
          })
        }
        recordsCount={records.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 overflow-x-hidden">
        {/* ================= 1. KIOSK MODE ================= */}
        {activeTab === 'kiosk' && (
          <div>
            {/* Step Progress Stepper */}
            <div className="max-w-3xl mx-auto mb-6 px-2">
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { step: 1, label: '1. 환자 접수 (이름)', icon: HeartHandshake },
                  { step: 2, label: '2. 마음 문진 (증상)', icon: HeartCrack },
                  { step: 3, label: '3. 처방 조제 & 약봉투', icon: Pill },
                ].map((s) => {
                  const Icon = s.icon;
                  const isActive = kioskStep === s.step;
                  const isDone = kioskStep > s.step;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => {
                        if (isDone || isActive) {
                          playButtonClickSound(config.soundEnabled);
                          setKioskStep(s.step as 1 | 2 | 3);
                        }
                      }}
                      className={`p-3 sm:p-3.5 rounded-2xl border-2 text-left flex flex-col sm:flex-row items-center gap-2.5 transition-all ${
                        isActive
                          ? 'bg-[#4D96FF] text-white border-[#4D96FF] shadow-[0_4px_0_0_#3166B0] font-black'
                          : isDone
                          ? 'bg-[#6BCB77]/15 text-[#2D5A27] border-[#6BCB77] font-black hover:bg-[#6BCB77]/25'
                          : 'bg-white text-[#8B4513]/70 border-[#FFEBB7]'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black flex-shrink-0 ${
                          isActive
                            ? 'bg-white text-[#4D96FF]'
                            : isDone
                            ? 'bg-[#6BCB77] text-white'
                            : 'bg-[#FFF9ED] text-[#8B4513]'
                        }`}
                      >
                        {isDone ? '✓' : s.step}
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step Views */}
            {kioskStep === 1 && (
              <KioskStep1Patient
                patient={patient}
                setPatient={setPatient}
                onNext={() => setKioskStep(2)}
                config={config}
                savedStudents={savedStudents}
                setSavedStudents={setSavedStudents}
              />
            )}

            {kioskStep === 2 && (
              <KioskStep3Symptom
                symptom={symptom}
                setSymptom={setSymptom}
                studentName={patient.studentName}
                onNext={() => {
                  const generated = createDiagnosisFromSymptom(symptom, patient, config);
                  setDiagnosis(generated);
                  setKioskStep(3);
                }}
                onPrev={() => setKioskStep(1)}
                config={config}
              />
            )}

            {kioskStep === 3 && (
              <KioskStep4Prescription
                patient={patient}
                symptom={symptom}
                diagnosis={diagnosis}
                setDiagnosis={setDiagnosis}
                config={config}
                setConfig={setConfig}
                onSaveRecord={handleSaveRecord}
                onOpenPrintModal={() => setActiveTab('studio')}
                onPrev={() => setKioskStep(2)}
              />
            )}
          </div>
        )}

        {/* ================= 2. MEDICINE BAG PRINT & IMAGE SAVE MODE ================= */}
        {activeTab === 'studio' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Top Toolbar */}
            <div className="bg-white p-5 rounded-[32px] border-4 border-[#FFD93D] shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white bg-[#FF8B13] px-3 py-0.5 rounded-full shadow-xs">
                      약봉투 인쇄 도안
                    </span>
                    <span className="text-xs text-[#8B4513] font-bold">
                      환자: {patient.studentName || '어린이'}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg md:text-xl font-black text-[#E63946] tracking-tight mt-1 flex items-center gap-1.5 whitespace-nowrap">
                    <span className="whitespace-nowrap">접이식 마음 약봉투 도안 & 이미지 저장</span>
                    <Sparkles className="w-4 h-4 text-[#FFD93D] fill-[#FFD93D] flex-shrink-0" />
                  </h2>
                </div>

                {/* Template Style Toggle & Image Save Action */}
                <div className="flex items-center gap-2 flex-wrap justify-end">
                  {/* Back to Kiosk Button */}
                  <button
                    type="button"
                    onClick={() => {
                      playButtonClickSound(config.soundEnabled);
                      setKioskStep(3);
                      setActiveTab('kiosk');
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#FFF9ED] text-[#8B4513] border-2 border-[#FFEBB7] rounded-2xl text-xs font-black transition-colors cursor-pointer"
                    title="처방전 수정 화면으로 돌아가기"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>처방 수정하기</span>
                  </button>

                  {/* Template Selection */}
                  <div className="flex bg-[#FFF9ED] p-1 rounded-2xl border-2 border-[#FFEBB7] w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => {
                        playButtonClickSound(config.soundEnabled);
                        setStudioTemplateType('foldable-envelope');
                      }}
                      className={`flex-1 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer sm:flex-none ${
                        studioTemplateType === 'foldable-envelope'
                          ? 'bg-[#FF8B13] text-white shadow-xs'
                          : 'text-[#8B4513]'
                      }`}
                    >
                      ✂️ 접이식 약봉투
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playButtonClickSound(config.soundEnabled);
                        setStudioTemplateType('prescription-card');
                      }}
                      className={`flex-1 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer sm:flex-none ${
                        studioTemplateType === 'prescription-card'
                          ? 'bg-[#FF8B13] text-white shadow-xs'
                          : 'text-[#8B4513]'
                      }`}
                    >
                      📋 처방 카드
                    </button>
                  </div>

                  {/* Main Action: Download High-Res PNG */}
                  <button
                    type="button"
                    disabled={isDownloading}
                    onClick={handleStudioDownload}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#6BCB77] hover:bg-[#5bb866] text-white rounded-2xl text-xs sm:text-sm font-black shadow-[0_4px_0_0_#3B9646] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isDownloading ? '저장 중...' : '약봉투 이미지 저장 (PNG) 💾'}</span>
                  </button>
                </div>
              </div>

              {/* Live Pharmacy Name Customization Bar */}
              <div className="pt-3 border-t-2 border-[#FFEBB7] flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 bg-[#FFF9ED] p-3 rounded-2xl">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-base">🏥</span>
                  <span className="text-xs font-black text-[#8B4513]">약국 이름:</span>
                </div>
                <div className="flex-1 w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0">
                  <input
                    type="text"
                    value={config.pharmacyName}
                    onChange={(e) => setConfig((prev) => ({ ...prev, pharmacyName: e.target.value }))}
                    placeholder="약국 이름을 입력하세요 (예: 행복가득 마음약국)"
                    className="flex-1 bg-white px-3 py-1.5 rounded-xl border-2 border-[#FFEBB7] font-black text-xs sm:text-sm text-[#0072CE] focus:outline-none focus:border-[#FF8B13]"
                  />
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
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
                          setConfig((prev) => ({ ...prev, pharmacyName: presetName }));
                        }}
                        className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          config.pharmacyName === presetName
                            ? 'bg-[#FF8B13] text-white border-[#FF8B13] shadow-xs'
                            : 'bg-white text-[#8B4513] border-[#FFEBB7] hover:bg-[#FFEBB7]'
                        }`}
                      >
                        {presetName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Template Visual Preview */}
            <div
              id="studio-canvas-target"
              className="bg-white rounded-[28px] p-3 sm:p-6 border-4 border-[#FF8B13] shadow-lg overflow-x-auto"
            >
              {studioTemplateType === 'foldable-envelope' ? (
                <MedicineBagFoldable
                  patient={patient}
                  symptom={symptom}
                  diagnosis={diagnosis}
                  config={config}
                />
              ) : (
                <MedicineCard
                  patient={patient}
                  symptom={symptom}
                  diagnosis={diagnosis}
                  config={config}
                />
              )}
            </div>
          </div>
        )}

        {/* ================= 3. CLASS HISTORY LOG MODE ================= */}
        {activeTab === 'history' && (
          <ClassHistory
            records={records}
            setRecords={setRecords}
            onSelectRecordToView={handleSelectRecordToView}
            config={config}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-[#4B2C20] py-4 text-center text-xs text-white/70 font-medium no-print">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center">
          <span className="text-white font-black text-sm">어린이 마음 클리닉</span>
        </div>
      </footer>

      {/* Settings Modal */}
      <HospitalSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        setConfig={setConfig}
        savedStudents={savedStudents}
        setSavedStudents={setSavedStudents}
      />
    </div>
  );
}
