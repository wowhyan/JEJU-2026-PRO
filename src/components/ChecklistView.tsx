import React from 'react';
import { INITIAL_CHECKLIST, ENTRY_WARNING_INFO } from '../data/checklistData';
import { ExternalLink, AlertTriangle, FileText, CheckCircle, Info } from 'lucide-react';

export const ChecklistView: React.FC = () => {
  return (
    <div className="space-y-4 pb-20 max-w-md mx-auto">
      {/* Page Title Header Card */}
      <div className="bg-gradient-to-br from-[#FFF9F2] to-[#F5EFE6] p-4 rounded-2xl border border-[#E8E2D5] shadow-xs space-y-1">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#FF7E29]/15 text-[#FF7E29] rounded-xl">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#3D352E]">濟州行前準備與注意事項</h2>
            <p className="text-xs text-[#8A7E72]">三代同堂出國備查指引 • 輕鬆易讀</p>
          </div>
        </div>
      </div>

      {/* 🚨 入境重要提醒 Card */}
      <div className="bg-[#FFF8F0] border-2 border-[#FF9854] p-4 rounded-2xl shadow-xs space-y-2.5">
        <div className="flex items-center gap-2 text-[#D95F00] font-bold text-sm border-b border-[#FFE0CB] pb-2">
          <AlertTriangle className="w-5 h-5 shrink-0 animate-pulse text-[#FF7E29]" />
          <span>！入境重要提醒！</span>
        </div>
        <div className="space-y-2 text-xs text-[#5C5247] leading-relaxed">
          <div className="bg-white/90 p-3 rounded-xl border border-[#FFE0CB] flex items-start gap-2">
            <span className="text-[#FF7E29] font-bold">1.</span>
            <span>
              <strong>取消紙本海關申報</strong>：韓國已取消紙本海關申報單，無申報物品者請直接走<strong>「綠色通道」</strong>過關。
            </span>
          </div>
          <div className="bg-white/90 p-3 rounded-xl border border-[#FFE0CB] flex items-start gap-2">
            <span className="text-[#FF7E29] font-bold">2.</span>
            <span>
              <strong>免 K-ETA 許可</strong>：持台灣護照至 <strong>2026 年底</strong>免申請 K-ETA。
            </span>
          </div>
        </div>
      </div>

      {/* 行前檢查清單 (極簡排版、高易讀性) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold text-[#3D352E] flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-[#FF7E29]" />
            <span>行前檢查清單 (必備項目)</span>
          </h3>
          <span className="text-[10px] bg-[#E8E2D5] text-[#5C5247] px-2 py-0.5 rounded-full font-medium">
            共 {INITIAL_CHECKLIST.length} 項
          </span>
        </div>

        <div className="space-y-2.5">
          {INITIAL_CHECKLIST.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white p-3.5 rounded-2xl border border-[#E8E2D5] shadow-2xs space-y-1.5 transition-all hover:border-[#FF7E29]/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#FAF8F5] border border-[#E0D7C6] text-[#8A7E72] text-[11px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-bold text-[#3D352E]">{item.title}</span>
                </div>

                {item.isImportant && (
                  <span className="text-[10px] bg-[#FF7E29]/15 text-[#D95F00] font-bold px-2 py-0.5 rounded-full shrink-0 border border-[#FF7E29]/30">
                    必備
                  </span>
                )}
              </div>

              {item.detail && (
                <p className="text-xs text-[#6E6357] pl-7 leading-relaxed flex items-start gap-1">
                  <Info className="w-3.5 h-3.5 text-[#8A7E72] shrink-0 mt-0.5" />
                  <span>{item.detail}</span>
                </p>
              )}

              {item.link && (
                <div className="pl-7 pt-1">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#FF7E29] font-bold bg-[#FF7E29]/10 hover:bg-[#FF7E29]/20 px-3 py-1.5 rounded-xl border border-[#FF7E29]/30 transition-all active:scale-95"
                  >
                    <span>開啟 e-Arrival Card 申報網站</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
