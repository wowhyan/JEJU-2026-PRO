import React, { useState, useEffect } from 'react';
import { ExpenseRecord, FamilySplit, SplitMode } from '../types';
import {
  Calculator,
  PlusCircle,
  Coins,
  Receipt,
  Users,
  Trash2,
  ArrowRightLeft,
  DollarSign,
  TrendingUp,
  PieChart,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

const STORAGE_EXPENSES_KEY = 'jeju_expense_records';
const STORAGE_POOL_KEY = 'jeju_pool_fund_krw';
const STORAGE_FX_KEY = 'jeju_fx_rate';

export const ExpensesView: React.FC = () => {
  // Exchange rate: default 1 TWD = 42 KRW
  const [fxRate, setFxRate] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FX_KEY);
      return saved ? parseFloat(saved) : 42;
    } catch {
      return 42;
    }
  });

  // Pool fund in KRW
  const [poolFundKRW, setPoolFundKRW] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_POOL_KEY);
      return saved ? parseFloat(saved) : 2100000; // default 2,100,000 KRW (~50,000 TWD) initial pool
    } catch {
      return 2100000;
    }
  });

  // Expense transactions
  const [records, setRecords] = useState<ExpenseRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_EXPENSES_KEY);
      if (saved) return JSON.parse(saved);

      // Default initial records for demonstration
      return [
        {
          id: 'rec_1',
          date: '2026-07-31',
          title: '包車訂金與第一天接機',
          amountKRW: 250000,
          amountTWD: Math.round(250000 / 42),
          paidFromPool: true,
          splitMode: 'mode_a',
          familySplitsKRW: { familyA: 75000, familyB: 100000, familyC: 75000 },
          familySplitsTWD: {
            familyA: Math.round(75000 / 42),
            familyB: Math.round(100000 / 42),
            familyC: Math.round(75000 / 42),
          },
          category: 'transport',
        },
        {
          id: 'rec_2',
          date: '2026-08-01',
          title: 'Aqua Planet 水族館團體門票',
          amountKRW: 168000,
          amountTWD: Math.round(168000 / 42),
          paidFromPool: true,
          splitMode: 'mode_b',
          familySplitsKRW: { familyA: 42000, familyB: 84000, familyC: 42000 },
          familySplitsTWD: {
            familyA: Math.round(42000 / 42),
            familyB: Math.round(84000 / 42),
            familyC: Math.round(42000 / 42),
          },
          category: 'ticket',
        },
      ];
    } catch {
      return [];
    }
  });

  // Calculator helper states
  const [calcKRW, setCalcKRW] = useState<string>('');
  const [calcTWD, setCalcTWD] = useState<string>('');

  // New Expense Form State
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<'food' | 'ticket' | 'transport' | 'shopping' | 'other'>('food');
  const [formSplitMode, setFormSplitMode] = useState<SplitMode>('mode_a');
  const [formAmountKRW, setFormAmountKRW] = useState('');
  const [formPaidFromPool, setFormPaidFromPool] = useState(true);

  // Mode B per family KRW inputs
  const [modeBAmountA, setModeBAmountA] = useState('');
  const [modeBAmountB, setModeBAmountB] = useState('');
  const [modeBAmountC, setModeBAmountC] = useState('');

  // Top up pool modal state
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [topUpKRW, setTopUpKRW] = useState('');

  // LocalStorage sync
  useEffect(() => {
    localStorage.setItem(STORAGE_FX_KEY, fxRate.toString());
  }, [fxRate]);

  useEffect(() => {
    localStorage.setItem(STORAGE_POOL_KEY, poolFundKRW.toString());
  }, [poolFundKRW]);

  useEffect(() => {
    localStorage.setItem(STORAGE_EXPENSES_KEY, JSON.stringify(records));
  }, [records]);

  // Handle calculator conversion
  const handleCalcKRWChange = (val: string) => {
    setCalcKRW(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setCalcTWD((num / fxRate).toFixed(0));
    } else {
      setCalcTWD('');
    }
  };

  const handleCalcTWDChange = (val: string) => {
    setCalcTWD(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setCalcKRW((num * fxRate).toFixed(0));
    } else {
      setCalcKRW('');
    }
  };

  // Add new transaction
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      alert('請輸入消費項目名稱！');
      return;
    }

    let totalKRW = 0;
    let splitsKRW: FamilySplit = { familyA: 0, familyB: 0, familyC: 0 };

    if (formSplitMode === 'mode_a') {
      totalKRW = parseFloat(formAmountKRW);
      if (isNaN(totalKRW) || totalKRW <= 0) {
        alert('請輸入有效的金額！');
        return;
      }
      // Mode A ratio: B=40%, C=30%, A=30%
      splitsKRW = {
        familyB: Math.round(totalKRW * 0.4),
        familyC: Math.round(totalKRW * 0.3),
        familyA: Math.round(totalKRW * 0.3),
      };
    } else {
      // Mode B: Custom per head amounts
      const a = parseFloat(modeBAmountA) || 0;
      const b = parseFloat(modeBAmountB) || 0;
      const c = parseFloat(modeBAmountC) || 0;
      totalKRW = a + b + c;

      if (totalKRW <= 0) {
        alert('請至少填寫一家的人頭金額！');
        return;
      }

      splitsKRW = {
        familyA: a,
        familyB: b,
        familyC: c,
      };
    }

    const totalTWD = Math.round(totalKRW / fxRate);
    const splitsTWD: FamilySplit = {
      familyA: Math.round(splitsKRW.familyA / fxRate),
      familyB: Math.round(splitsKRW.familyB / fxRate),
      familyC: Math.round(splitsKRW.familyC / fxRate),
    };

    const newRecord: ExpenseRecord = {
      id: `rec_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      title: formTitle.trim(),
      amountKRW: totalKRW,
      amountTWD: totalTWD,
      paidFromPool: formPaidFromPool,
      splitMode: formSplitMode,
      familySplitsKRW: splitsKRW,
      familySplitsTWD: splitsTWD,
      category: formCategory,
    };

    setRecords([newRecord, ...records]);

    // Reset Form
    setFormTitle('');
    setFormAmountKRW('');
    setModeBAmountA('');
    setModeBAmountB('');
    setModeBAmountC('');
  };

  const handleDeleteRecord = (id: string) => {
    if (window.confirm('確定要刪除這筆記帳紀錄嗎？')) {
      setRecords(records.filter((r) => r.id !== id));
    }
  };

  const handleAddTopUp = () => {
    const num = parseFloat(topUpKRW);
    if (!isNaN(num) && num > 0) {
      setPoolFundKRW(poolFundKRW + num);
      setTopUpKRW('');
      setShowTopUpModal(false);
    } else {
      alert('請輸入有效的儲值金額！');
    }
  };

  // Calculations
  const totalPoolSpentKRW = records
    .filter((r) => r.paidFromPool)
    .reduce((sum, r) => sum + r.amountKRW, 0);

  const remainingPoolKRW = poolFundKRW - totalPoolSpentKRW;
  const remainingPoolTWD = Math.round(remainingPoolKRW / fxRate);

  // Total accumulated split calculations per family
  const familyTotals = records.reduce(
    (acc, r) => {
      acc.familyA.krw += r.familySplitsKRW.familyA;
      acc.familyA.twd += r.familySplitsTWD.familyA;

      acc.familyB.krw += r.familySplitsKRW.familyB;
      acc.familyB.twd += r.familySplitsTWD.familyB;

      acc.familyC.krw += r.familySplitsKRW.familyC;
      acc.familyC.twd += r.familySplitsTWD.familyC;

      return acc;
    },
    {
      familyA: { krw: 0, twd: 0 },
      familyB: { krw: 0, twd: 0 },
      familyC: { krw: 0, twd: 0 },
    }
  );

  return (
    <div className="space-y-4 pb-20 max-w-md mx-auto">
      {/* Real-time Exchange Calculator Banner */}
      <div className="bg-gradient-to-r from-[#FFF8F0] to-[#F0EAD6] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#3D352E] flex items-center gap-1.5">
            <ArrowRightLeft className="w-4 h-4 text-[#FF7E29]" /> 韓元 ↔ 台幣 即時試算
          </span>
          <div className="flex items-center gap-1 text-[11px] text-[#8A7E72] font-semibold bg-white/80 px-2 py-0.5 rounded-lg border border-[#E0D7C6]">
            <span>1 TWD =</span>
            <input
              type="number"
              value={fxRate}
              onChange={(e) => setFxRate(parseFloat(e.target.value) || 42)}
              className="w-10 text-center font-bold text-[#FF7E29] bg-transparent focus:outline-none"
            />
            <span>KRW</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white p-2.5 rounded-xl border border-[#E8E2D5] focus-within:border-[#FF7E29]">
            <label className="text-[10px] font-bold text-[#8A7E72] block mb-1">韓元 (KRW ₩)</label>
            <input
              type="number"
              placeholder="輸入 KRW..."
              value={calcKRW}
              onChange={(e) => handleCalcKRWChange(e.target.value)}
              className="w-full font-bold text-sm text-[#3D352E] focus:outline-none bg-transparent"
            />
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-[#E8E2D5] focus-within:border-[#FF7E29]">
            <label className="text-[10px] font-bold text-[#8A7E72] block mb-1">約合台幣 (TWD $)</label>
            <input
              type="number"
              placeholder="輸入 TWD..."
              value={calcTWD}
              onChange={(e) => handleCalcTWDChange(e.target.value)}
              className="w-full font-bold text-sm text-[#FF7E29] focus:outline-none bg-transparent"
            />
          </div>
        </div>
      </div>

      {/* Pool Fund Status Card */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-[#FF7E29]" />
            <div>
              <h3 className="text-sm font-bold text-[#3D352E]">公積金總餘額</h3>
              <p className="text-[11px] text-[#8A7E72]">公用開銷從公積金扣除</p>
            </div>
          </div>

          <button
            onClick={() => setShowTopUpModal(true)}
            className="bg-[#FFF8F0] hover:bg-[#FFE0CB] text-[#FF7E29] font-bold text-xs px-3 py-1.5 rounded-xl border border-[#FF7E29]/30 active:scale-95 transition-all flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>注資/調整</span>
          </button>
        </div>

        <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2D5] flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#8A7E72] block font-semibold">剩餘韓元</span>
            <span className="text-lg font-extrabold text-[#3D352E]">
              ₩ {remainingPoolKRW.toLocaleString()}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#8A7E72] block font-semibold">折合台幣</span>
            <span className="text-base font-bold text-[#FF7E29]">
              NT$ {remainingPoolTWD.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex justify-between text-[11px] text-[#8A7E72] px-1 font-medium">
          <span>初始總公積金: ₩ {poolFundKRW.toLocaleString()}</span>
          <span>已支出: ₩ {totalPoolSpentKRW.toLocaleString()}</span>
        </div>
      </div>

      {/* 3 Families Bill Breakdown Overview */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-2.5">
        <h3 className="text-xs font-bold text-[#3D352E] flex items-center gap-1.5">
          <Users className="w-4 h-4 text-[#FF7E29]" /> 三組家庭個人累計結算帳單
        </h3>

        <div className="grid grid-cols-3 gap-2 text-xs">
          {/* Group B: 姊家 40% */}
          <div className="bg-[#FFF8F0] p-2.5 rounded-xl border border-[#FFE0CB] space-y-1">
            <div className="flex items-center justify-between font-bold text-[#3D352E]">
              <span>姊家 (B組)</span>
              <span className="text-[10px] text-[#FF7E29] bg-[#FF7E29]/10 px-1 rounded">40%</span>
            </div>
            <div className="font-extrabold text-[#3D352E] text-xs mt-1">
              NT$ {familyTotals.familyB.twd.toLocaleString()}
            </div>
            <div className="text-[10px] text-[#8A7E72]">
              ₩ {familyTotals.familyB.krw.toLocaleString()}
            </div>
          </div>

          {/* Group C: 我家 30% */}
          <div className="bg-[#FFF8F0] p-2.5 rounded-xl border border-[#FFE0CB] space-y-1">
            <div className="flex items-center justify-between font-bold text-[#3D352E]">
              <span>我家 (C組)</span>
              <span className="text-[10px] text-[#FF7E29] bg-[#FF7E29]/10 px-1 rounded">30%</span>
            </div>
            <div className="font-extrabold text-[#3D352E] text-xs mt-1">
              NT$ {familyTotals.familyC.twd.toLocaleString()}
            </div>
            <div className="text-[10px] text-[#8A7E72]">
              ₩ {familyTotals.familyC.krw.toLocaleString()}
            </div>
          </div>

          {/* Group A: 爸媽家 30% */}
          <div className="bg-[#FFF8F0] p-2.5 rounded-xl border border-[#FFE0CB] space-y-1">
            <div className="flex items-center justify-between font-bold text-[#3D352E]">
              <span>爸媽家 (A組)</span>
              <span className="text-[10px] text-[#FF7E29] bg-[#FF7E29]/10 px-1 rounded">30%</span>
            </div>
            <div className="font-extrabold text-[#3D352E] text-xs mt-1">
              NT$ {familyTotals.familyA.twd.toLocaleString()}
            </div>
            <div className="text-[10px] text-[#8A7E72]">
              ₩ {familyTotals.familyA.krw.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Add New Expense Form */}
      <form onSubmit={handleAddExpense} className="bg-white p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-[#3D352E] flex items-center gap-1.5">
          <Receipt className="w-4 h-4 text-[#FF7E29]" /> 新增消費紀錄與拆帳
        </h3>

        {/* Title */}
        <div>
          <label className="text-[11px] font-bold text-[#8A7E72] block mb-1">消費項目名稱</label>
          <input
            type="text"
            placeholder="例如：黑豬肉晚餐、水族館門票..."
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            className="w-full bg-[#FAF8F5] border border-[#E8E2D5] rounded-xl px-3 py-2 text-xs text-[#3D352E] focus:outline-none focus:border-[#FF7E29]"
          />
        </div>

        {/* Split Mode Selector */}
        <div>
          <label className="text-[11px] font-bold text-[#8A7E72] block mb-1">拆帳模式選擇</label>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setFormSplitMode('mode_a')}
              className={`py-2 px-2.5 rounded-xl border text-center transition-all ${
                formSplitMode === 'mode_a'
                  ? 'bg-[#FF7E29] text-white border-[#FF7E29] shadow-xs'
                  : 'bg-[#FAF8F5] text-[#5C5247] border-[#E8E2D5]'
              }`}
            >
              模式 A：依固定比例拆帳
              <span className="block text-[10px] font-normal opacity-90">姊40% / 我30% / 爸媽30%</span>
            </button>

            <button
              type="button"
              onClick={() => setFormSplitMode('mode_b')}
              className={`py-2 px-2.5 rounded-xl border text-center transition-all ${
                formSplitMode === 'mode_b'
                  ? 'bg-[#FF7E29] text-white border-[#FF7E29] shadow-xs'
                  : 'bg-[#FAF8F5] text-[#5C5247] border-[#E8E2D5]'
              }`}
            >
              模式 B：自訂人頭金額
              <span className="block text-[10px] font-normal opacity-90">門票/自選個人費用</span>
            </button>
          </div>
        </div>

        {/* Amount Input for Mode A */}
        {formSplitMode === 'mode_a' ? (
          <div>
            <label className="text-[11px] font-bold text-[#8A7E72] block mb-1">總消費金額 (韓元 ₩)</label>
            <input
              type="number"
              placeholder="輸入總韓元金額..."
              value={formAmountKRW}
              onChange={(e) => setFormAmountKRW(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E8E2D5] rounded-xl px-3 py-2 text-xs font-bold text-[#3D352E] focus:outline-none focus:border-[#FF7E29]"
            />
            {formAmountKRW && !isNaN(parseFloat(formAmountKRW)) && (
              <p className="text-[11px] text-[#8A7E72] mt-1 font-medium">
                約合 NT$ {Math.round(parseFloat(formAmountKRW) / fxRate).toLocaleString()} ➔ 姊家: ₩{Math.round(parseFloat(formAmountKRW) * 0.4).toLocaleString()} | 我家: ₩{Math.round(parseFloat(formAmountKRW) * 0.3).toLocaleString()} | 爸媽: ₩{Math.round(parseFloat(formAmountKRW) * 0.3).toLocaleString()}
              </p>
            )}
          </div>
        ) : (
          /* Custom Amount Inputs for Mode B */
          <div className="space-y-2 bg-[#FAF8F5] p-3 rounded-xl border border-[#E8E2D5]">
            <span className="text-[11px] font-bold text-[#3D352E] block">各家實際花費金額 (韓元 ₩)</span>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] text-[#8A7E72] block mb-0.5">姊家 (B組)</label>
                <input
                  type="number"
                  placeholder="₩"
                  value={modeBAmountB}
                  onChange={(e) => setModeBAmountB(e.target.value)}
                  className="w-full bg-white border border-[#E8E2D5] rounded-lg px-2 py-1.5 text-xs font-bold text-[#3D352E] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#8A7E72] block mb-0.5">我家 (C組)</label>
                <input
                  type="number"
                  placeholder="₩"
                  value={modeBAmountC}
                  onChange={(e) => setModeBAmountC(e.target.value)}
                  className="w-full bg-white border border-[#E8E2D5] rounded-lg px-2 py-1.5 text-xs font-bold text-[#3D352E] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#8A7E72] block mb-0.5">爸媽家 (A組)</label>
                <input
                  type="number"
                  placeholder="₩"
                  value={modeBAmountA}
                  onChange={(e) => setModeBAmountA(e.target.value)}
                  className="w-full bg-white border border-[#E8E2D5] rounded-lg px-2 py-1.5 text-xs font-bold text-[#3D352E] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Payment Source Checkbox */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="poolCheck"
            checked={formPaidFromPool}
            onChange={(e) => setFormPaidFromPool(e.target.checked)}
            className="w-4 h-4 accent-[#FF7E29] rounded"
          />
          <label htmlFor="poolCheck" className="text-xs text-[#3D352E] font-medium cursor-pointer">
            由「公積金」統一支付扣款
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-[#FF7E29] hover:bg-[#E56A15] text-white font-bold text-xs py-2.5 rounded-xl shadow-xs active:scale-98 transition-all"
        >
          新增此筆記帳紀錄
        </button>
      </form>

      {/* Transaction Records List */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-[#8A7E72] px-1 uppercase tracking-wider">
          消費歷史明細 ({records.length} 筆)
        </h3>

        {records.map((rec) => (
          <div key={rec.id} className="bg-white p-3.5 rounded-2xl border border-[#E8E2D5] shadow-xs space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-[#3D352E]">{rec.title}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      rec.splitMode === 'mode_a'
                        ? 'bg-[#FF7E29]/15 text-[#FF7E29]'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {rec.splitMode === 'mode_a' ? '比例拆帳 40/30/30' : '自訂金額人頭'}
                  </span>
                </div>
                <p className="text-[11px] text-[#8A7E72] mt-0.5">
                  {rec.date} • {rec.paidFromPool ? '公積金扣款' : '個人自付'}
                </p>
              </div>

              <div className="text-right">
                <span className="text-sm font-extrabold text-[#3D352E] block">
                  ₩ {rec.amountKRW.toLocaleString()}
                </span>
                <span className="text-xs text-[#FF7E29] font-bold">
                  NT$ {rec.amountTWD.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Split Details Bar */}
            <div className="bg-[#FAF8F5] p-2 rounded-xl text-[11px] text-[#5C5247] flex items-center justify-between border border-[#E8E2D5]/80">
              <span>姊家: ₩{rec.familySplitsKRW.familyB.toLocaleString()}</span>
              <span>我家: ₩{rec.familySplitsKRW.familyC.toLocaleString()}</span>
              <span>爸媽: ₩{rec.familySplitsKRW.familyA.toLocaleString()}</span>

              <button
                onClick={() => handleDeleteRecord(rec.id)}
                className="text-[#A09486] hover:text-red-600 p-1 rounded transition-colors"
                title="刪除紀錄"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Top Up Pool Fund Modal */}
      {showTopUpModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3 border border-[#E8E2D5] shadow-2xl">
            <h3 className="text-sm font-bold text-[#3D352E]">公積金注資 / 調整</h3>
            <p className="text-xs text-[#8A7E72]">輸入新增注入的韓元金額 (例如各家補繳公積金)</p>

            <input
              type="number"
              placeholder="輸入金額 (韓元)..."
              value={topUpKRW}
              onChange={(e) => setTopUpKRW(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E8E2D5] rounded-xl px-3 py-2 text-xs font-bold text-[#3D352E] focus:outline-none focus:border-[#FF7E29]"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowTopUpModal(false)}
                className="px-3 py-1.5 rounded-xl border border-[#E8E2D5] text-xs font-bold text-[#8A7E72]"
              >
                取消
              </button>
              <button
                onClick={handleAddTopUp}
                className="px-4 py-1.5 rounded-xl bg-[#FF7E29] text-white text-xs font-bold shadow-xs"
              >
                確認新增
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
