import { ChecklistItem } from '../types';

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'passport',
    category: '證件類',
    title: '護照正本（效期滿六個月以上）',
    detail: '全員護照必備，建議拍照存於手機相簿備查',
    isImportant: true,
  },
  {
    id: 'e_arrival_card',
    category: '入境文件',
    title: 'e-Arrival Card 入境電子卡',
    detail: '建議出發前填妥線上入境卡，通關更快速方便',
    link: 'https://www.e-arrivalcard.go.kr/portal/main/index.do?locale=CH',
    isImportant: true,
  },
  {
    id: 'driver_license',
    category: '證件類',
    title: '台灣駕照＋國際駕照',
    detail: '包車司機外若需臨時租車或駕照備查必備',
  },
  {
    id: 'medicines',
    category: '健康與護理',
    title: '旅遊備用藥（特別為兒童與長輩準備）',
    detail: '退燒藥、止瀉藥、感冒藥、暈車藥、OK繃、體溫計',
    isImportant: true,
  },
  {
    id: 'esim',
    category: '通訊網路',
    title: 'eSIM / 漫網卡 (推薦 SKT > KT > LGU+)',
    detail: '確認手機已開通且完成 eSIM 下載',
  },
  {
    id: 'insurance',
    category: '保險與保障',
    title: '旅遊平安險＋海外突發醫療險',
    detail: '含長輩及兒童突發急診與不便險',
  },
  {
    id: 'plug_adapter',
    category: '電子產品',
    title: '韓國轉接頭（雙圓孔 4.7mm / 220V）',
    detail: '韓國插頭圓孔較粗（4.7mm），建議帶2-3個轉接頭與延長線',
    isImportant: true,
  },
  {
    id: 'swimsuit',
    category: '衣物裝備',
    title: '泳裝與泳帽（天狼星酒店室內溫水泳池）',
    detail: '入住天狼星酒店第 3、4 晚可體驗頂樓泳池',
  },
  {
    id: 'q_code',
    category: '入境文件',
    title: 'Q-CODE 健康申報（無症狀免填）',
    detail: '若無發燒感冒症狀可免填，隨時注意最新規範',
  },
];

export const ENTRY_WARNING_INFO = {
  title: '🚨 韓國入境重要提醒',
  items: [
    '【海關申報】韓國已取消紙本海關申報單，無需申報物品者請直接走「綠色通道」快速通關。',
    '【免 K-ETA】持台灣護照旅客至 2026 年底前免申請 K-ETA 電子旅行許可。',
    '【退稅說明】樂天超市或大型店家購物滿額可現場直接退稅，或保存單據於機場辦理。',
    '【CatchTable】第 1 天抵達車上請務必即刻開啟 CatchTable 預訂第 4 天 DOTDAM 黑豬肉。',
  ],
};
