import React from 'react';
import { Scenario } from '../types';
import {
  Lock,
  AlertTriangle,
  MessageSquare,
  ShieldAlert,
  Smartphone,
  PhoneCall,
  HardDrive,
  Mail,
  FileWarning,
  RefreshCw,
  FolderArchive,
  Terminal,
  HelpCircle,
} from 'lucide-react';

interface SimulationMockupProps {
  scenario: Scenario;
}

export const SimulationMockup: React.FC<SimulationMockupProps> = ({ scenario }) => {
  const { simulation } = scenario;

  const renderSimulationContent = () => {
    switch (simulation.type) {
      case 'portal':
        return (
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#D6E0BB] flex items-center justify-center mb-4 shadow-inner">
              <Lock className="w-8 h-8 text-[#4E5C31]" />
            </div>
            <h4 className="font-editorial text-base md:text-lg font-bold text-[#2A2622] tracking-wide mb-1">
              {simulation.title}
            </h4>
            <p className="font-mono text-xs text-[#6B6458] mb-4">
              user: {simulation.meta?.username ?? 'student.p07'}
            </p>
            <div className="w-full bg-[#FAF5E6] border border-[#D9D1BE] rounded-xl p-3 text-xs text-[#8A6D27] flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#C4881A] shrink-0" />
              <span>{simulation.meta?.alert ?? 'Password yang sama terdeteksi di 2 akun'}</span>
            </div>
          </div>
        );

      case 'breach':
        return (
          <div className="p-4 space-y-3">
            <div className="bg-[#B9443B] text-white p-3 rounded-xl flex items-center gap-3 shadow-xs">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-xs uppercase tracking-wider">Pwned Alert!</p>
                <p className="text-[11px] opacity-90">Kredensial Anda bocor di forum publik</p>
              </div>
            </div>
            <div className="bg-[#FAF8F3] border border-[#E2DCCE] rounded-xl p-3 text-xs text-[#443E36] leading-relaxed">
              <p className="font-semibold text-[#8B3128] mb-1">Data Leak Summary:</p>
              <p>{simulation.content}</p>
            </div>
          </div>
        );

      case 'chat':
        return (
          <div className="p-3 space-y-2.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E0D9C8]">
              <div className="w-7 h-7 rounded-full bg-[#BCCCA0] flex items-center justify-center text-xs font-bold text-[#2E3B18]">
                T
              </div>
              <div>
                <p className="text-xs font-bold text-[#2C2825]">{simulation.title}</p>
                <p className="text-[10px] text-[#558641]">● Online</p>
              </div>
            </div>
            <div className="bg-[#FFFFFF] border border-[#DFD8C8] p-3 rounded-2xl rounded-tl-xs text-xs text-[#35302A] leading-relaxed shadow-2xs">
              {simulation.content}
            </div>
            <p className="text-[10px] text-right text-[#888173]">14:23 WIB</p>
          </div>
        );

      case 'mfa_prompt':
        return (
          <div className="p-4 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#DCE6BF] flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-[#455729]" />
            </div>
            <h4 className="text-sm font-bold text-[#2A2622]">{simulation.title}</h4>
            <p className="text-xs text-[#5C5549] leading-relaxed">{simulation.content}</p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="border border-[#CCD8B0] bg-[#F4F8E9] p-2 rounded-lg text-[11px] font-medium text-[#38461E]">
                Authenticator App
              </div>
              <div className="border border-[#E0D9C8] bg-white p-2 rounded-lg text-[11px] text-[#6B6458]">
                SMS OTP
              </div>
            </div>
          </div>
        );

      case 'push_prompt':
        return (
          <div className="p-3 space-y-2">
            <div className="bg-[#2C2825] text-white p-3 rounded-2xl shadow-md">
              <div className="flex items-center justify-between text-[11px] text-[#C6BEB0] mb-1">
                <span>Authenticator Push</span>
                <span>Baru saja</span>
              </div>
              <p className="text-xs font-bold text-white mb-1.5">{simulation.subtitle}</p>
              <p className="text-[11px] text-[#D8D2C5] leading-relaxed mb-3">
                {simulation.content}
              </p>
              <div className="flex gap-2">
                <div className="flex-1 text-center py-1 bg-[#B54138] rounded-md text-[11px] font-bold text-white">
                  Tolak
                </div>
                <div className="flex-1 text-center py-1 bg-[#4E8842] rounded-md text-[11px] font-bold text-white">
                  Ya, Izinkan
                </div>
              </div>
            </div>
          </div>
        );

      case 'incoming_call':
        return (
          <div className="p-4 text-center space-y-3 bg-linear-to-b from-[#FAF7F0] to-[#EDE7D9] rounded-2xl">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#3B8253] text-white flex items-center justify-center animate-pulse shadow-md">
              <PhoneCall className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#282522]">{simulation.title}</p>
              <p className="text-[11px] text-[#8C3A33] font-medium">{simulation.subtitle}</p>
            </div>
            <p className="text-xs italic bg-white/90 p-2.5 rounded-xl border border-[#DFD8C8] text-[#474136]">
              {simulation.content}
            </p>
          </div>
        );

      case 'popup_warning':
        return (
          <div className="p-3">
            <div className="border-2 border-[#D94138] bg-[#FFF5F5] rounded-xl p-3 shadow-md animate-pulse">
              <div className="flex items-center gap-2 text-[#C02A21] font-bold text-xs mb-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>{simulation.title}</span>
              </div>
              <p className="text-[11px] text-[#554645] leading-relaxed mb-2.5">
                {simulation.content}
              </p>
              <div className="w-full text-center bg-[#D94138] text-white text-xs py-1.5 rounded-lg font-bold shadow-xs">
                DOWNLOAD SECFIX NOW! (2.1 MB)
              </div>
            </div>
          </div>
        );

      case 'system_update':
        return (
          <div className="p-3 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2B2723]">
              <RefreshCw className="w-4 h-4 text-[#4C6430] animate-spin" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-white border border-[#DDD5C3] p-3 rounded-xl text-xs text-[#504A3E]">
              <p className="font-semibold text-[#303B1E] mb-1">{simulation.subtitle}</p>
              <p className="leading-relaxed">{simulation.content}</p>
            </div>
          </div>
        );

      case 'app_eol':
        return (
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2 text-[#A2441D] text-xs font-bold">
              <FileWarning className="w-4 h-4" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-[#FFF8F0] border border-[#E9DAC6] p-3 rounded-xl text-xs text-[#544638] leading-relaxed">
              <p className="font-bold text-[#A2441D] mb-1">{simulation.subtitle}</p>
              <p>{simulation.content}</p>
            </div>
          </div>
        );

      case 'file_backup':
        return (
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#353029]">
              <HardDrive className="w-4 h-4 text-[#4A5E2E]" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-white border border-[#DFD8C8] p-3 rounded-xl text-xs text-[#4E473D] leading-relaxed font-mono">
              {simulation.content}
            </div>
          </div>
        );

      case 'external_disk':
        return (
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#353029]">
              <FolderArchive className="w-4 h-4 text-[#4A5E2E]" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-[#FAF7EE] border border-[#D9D1BF] p-3 rounded-xl text-xs text-[#4F483F] leading-relaxed">
              <p className="font-semibold text-[#8C5220] mb-1">{simulation.subtitle}</p>
              <p>{simulation.content}</p>
            </div>
          </div>
        );

      case 'ransomware':
        return (
          <div className="p-3">
            <div className="bg-[#1C0605] text-[#FF6354] p-3.5 rounded-xl border border-[#941A13] shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2 text-[#FF453A]">
                <Terminal className="w-4 h-4" />
                <span>{simulation.title}</span>
              </div>
              <p className="font-mono text-[11px] leading-relaxed text-[#FFD1CC] mb-3">
                {simulation.content}
              </p>
              <div className="bg-[#3D0C0A] p-2 rounded-lg text-center font-mono text-[10px] text-[#FFA89F]">
                Time Remaining: 47:59:12
              </div>
            </div>
          </div>
        );

      case 'phishing_sms':
        return (
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#443E36]">
              <MessageSquare className="w-4 h-4 text-[#5F6F3D]" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-[#FAF6EC] border border-[#DFD7C4] p-3 rounded-2xl rounded-bl-xs text-xs text-[#3A352C] leading-relaxed">
              {simulation.content}
            </div>
          </div>
        );

      case 'courier_chat':
        return (
          <div className="p-3 space-y-2">
            <div className="bg-[#075E54] text-white px-3 py-2 rounded-t-xl text-xs font-bold flex items-center justify-between">
              <span>Kurir Express (WhatsApp)</span>
              <span className="text-[10px] text-[#BEE3DB]">Online</span>
            </div>
            <div className="bg-[#ECE5DD] p-3 rounded-b-xl space-y-2">
              <div className="bg-white p-2.5 rounded-xl text-xs text-[#2B2925] shadow-2xs leading-relaxed">
                {simulation.content}
              </div>
            </div>
          </div>
        );

      case 'phishing_email':
        return (
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#3B352D]">
              <Mail className="w-4 h-4 text-[#8C342C]" />
              <span>{simulation.title}</span>
            </div>
            <div className="bg-white border border-[#DFD8C8] p-3 rounded-xl text-xs text-[#484237] whitespace-pre-line leading-relaxed">
              {simulation.content}
            </div>
          </div>
        );

      default:
        return (
          <div className="p-4 text-xs text-[#524B3F]">
            {simulation.content ?? 'Simulasi Skenario Cyber Security'}
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      <div className="bg-[#FFFDF5] border-2 border-ink rounded-2xl shadow-[0_3px_0_rgba(22,19,17,0.85)] overflow-hidden flex flex-col">
        <div className="bg-[#F3EEDC] px-3.5 py-1.5 border-b border-[#DCD3BB] flex items-center justify-end">
          <span className="text-[10px] font-mono-ui tracking-widest text-[#7C7465] uppercase font-bold">
            SIMULASI FIKTIF
          </span>
        </div>

        <div className="p-3 min-h-[150px] flex flex-col justify-center">
          {renderSimulationContent()}
        </div>
      </div>
    </div>
  );
};
