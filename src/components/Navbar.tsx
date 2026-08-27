import React from 'react';
import { HospitalConfig } from '../types';
import { 
  HeartHandshake, 
  Printer, 
  ClipboardList, 
  Settings, 
  Volume2, 
  VolumeX, 
  Sparkles,
  PlusCircle
} from 'lucide-react';
import { playButtonClickSound } from '../utils/audio';

interface NavbarProps {
  activeTab: 'kiosk' | 'studio' | 'history';
  setActiveTab: (tab: 'kiosk' | 'studio' | 'history') => void;
  config: HospitalConfig;
  onOpenSettings: () => void;
  onNewPatient: () => void;
  onToggleSound: () => void;
  recordsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  config,
  onOpenSettings,
  onNewPatient,
  onToggleSound,
  recordsCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FFD93D] border-b-4 border-[#FF8B13]/30 shadow-md no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 py-2 sm:h-20 sm:flex-nowrap sm:py-0">
          {/* Logo and Hospital Name */}
          <div 
            id="nav-brand"
            onClick={() => {
              playButtonClickSound(config.soundEnabled);
              setActiveTab('kiosk');
            }}
            className="flex min-w-0 flex-1 items-center gap-2.5 cursor-pointer group sm:flex-none sm:gap-3.5"
          >
            <div className="w-14 h-11 sm:w-20 sm:h-16 rounded-2xl bg-white flex items-center justify-center shadow-inner border-2 border-white/80 overflow-hidden group-hover:scale-105 transition-transform flex-shrink-0">
              <img
                src="/gemidain-logo.png"
                alt="Gemidain 로고"
                className="w-full h-full object-contain p-1"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-2xl font-black text-[#E63946] tracking-tight flex items-center gap-1.5 drop-shadow-xs whitespace-nowrap">
                어린이 마음 클리닉
                <Sparkles className="hidden w-4 h-4 text-[#FF8B13] fill-[#FF8B13] sm:block" />
              </h1>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="order-3 -mx-1 flex w-full items-center gap-1.5 overflow-x-auto px-1 pb-1 sm:order-none sm:mx-0 sm:w-auto sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              id="tab-kiosk"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                setActiveTab('kiosk');
              }}
              className={`flex flex-shrink-0 items-center gap-1.5 px-3 py-2.5 rounded-2xl font-black text-xs sm:gap-2 sm:px-4 sm:text-sm transition-all ${
                activeTab === 'kiosk'
                  ? 'bg-[#4D96FF] text-white shadow-[0_4px_0_0_#3166B0] translate-y-[-2px]'
                  : 'bg-white/60 text-[#4B2C20] hover:bg-white hover:text-[#4D96FF]'
              }`}
            >
              <HeartHandshake className="w-4 h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">진료</span>
            </button>

            <button
              id="tab-studio"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                setActiveTab('studio');
              }}
              className={`flex flex-shrink-0 items-center gap-1.5 px-3 py-2.5 rounded-2xl font-black text-xs sm:gap-2 sm:px-4 sm:text-sm transition-all ${
                activeTab === 'studio'
                  ? 'bg-[#FF8B13] text-white shadow-[0_4px_0_0_#C56500] translate-y-[-2px]'
                  : 'bg-white/60 text-[#4B2C20] hover:bg-white hover:text-[#FF8B13]'
              }`}
            >
              <Printer className="w-4 h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">약봉투</span>
            </button>

            <button
              id="tab-history"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                setActiveTab('history');
              }}
              className={`flex flex-shrink-0 items-center gap-1.5 px-3 py-2.5 rounded-2xl font-black text-xs sm:gap-2 sm:px-4 sm:text-sm transition-all relative ${
                activeTab === 'history'
                  ? 'bg-[#6BCB77] text-white shadow-[0_4px_0_0_#3B9646] translate-y-[-2px]'
                  : 'bg-white/60 text-[#4B2C20] hover:bg-white hover:text-[#2D5A27]'
              }`}
            >
              <ClipboardList className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">진료 기록부</span>
              <span className="sm:hidden">기록</span>
              {recordsCount > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-black ${
                  activeTab === 'history' ? 'bg-white text-[#2D5A27]' : 'bg-[#FFD93D] text-[#8B4513]'
                }`}>
                  {recordsCount}
                </span>
              )}
            </button>
          </nav>

          {/* Quick Actions & Settings */}
          <div className="flex flex-shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              id="btn-new-patient"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                onNewPatient();
              }}
              title="새로운 환자 접수하기"
              className="flex items-center gap-1.5 px-2.5 py-2.5 bg-white text-[#E63946] hover:bg-rose-50 rounded-2xl font-black text-xs sm:px-3.5 sm:text-sm shadow-xs hover:shadow-md transition-all active:translate-y-0.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-[#E63946]" />
              <span className="hidden md:inline">새 환자 접수</span>
            </button>

            <button
              id="btn-toggle-sound"
              onClick={onToggleSound}
              title={config.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              className="p-2.5 bg-white/70 hover:bg-white text-[#4B2C20] rounded-2xl transition-all shadow-xs cursor-pointer"
            >
              {config.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#FF8B13]" />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
            </button>

            <button
              id="btn-open-settings"
              onClick={() => {
                playButtonClickSound(config.soundEnabled);
                onOpenSettings();
              }}
              title="병원 환경 설정"
              className="p-2.5 bg-white/70 hover:bg-white text-[#4B2C20] rounded-2xl transition-all shadow-xs cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
