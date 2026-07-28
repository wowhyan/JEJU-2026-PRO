export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  detail?: string;
  link?: string;
  isImportant?: boolean;
}

export type TagType = 'must_eat' | 'must_order' | 'must_buy_gift' | 'must_buy_item' | 'kids_friendly';

export interface GuideTag {
  type: TagType;
  label: string;
  content: string;
}

export interface NearbySpot {
  name: string;
  description: string;
  driveTime?: string;
  naverMapSearchKey?: string;
}

export interface ItineraryStation {
  id: string;
  timeRange: string;
  duration: string;
  title: string;
  subTitle?: string;
  phone?: string;
  driveTimeToNext?: string;
  description?: string;
  isPickupOrDropoff?: 'pickup' | 'dropoff' | 'both';
  driverNotice?: string; // 🚌 司機接送通知
  guideSecretNote?: string; // 📣 導遊悄悄話
  criticalWarning?: string;
  guideTags?: GuideTag[];
  nearbySpots?: NearbySpot[];
  naverMapSearchKey?: string;
}

export interface DayItinerary {
  dayNumber: number;
  date: string;
  title: string;
  subTitle: string;
  hasRainAlternative: boolean;
  rainNotice?: string;
  normalStations: ItineraryStation[];
  rainStations?: ItineraryStation[];
}

export interface WeatherData {
  temp: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'partly_cloudy';
  conditionText: string;
  high: number;
  low: number;
  pop: number; // Probability of precipitation (%)
  humidity: number;
  tip: string;
}

export type SplitMode = 'mode_a' | 'mode_b'; // Mode A: 40/30/30 ratio, Mode B: Custom per head

export interface FamilySplit {
  familyA: number; // 爸媽家 (30%)
  familyB: number; // 姊家 (40%)
  familyC: number; // 我家 (30%)
}

export interface ExpenseRecord {
  id: string;
  date: string;
  title: string;
  amountKRW: number;
  amountTWD: number;
  paidFromPool: boolean;
  paidByFamily?: 'familyA' | 'familyB' | 'familyC';
  splitMode: SplitMode;
  familySplitsKRW: FamilySplit;
  familySplitsTWD: FamilySplit;
  category?: 'food' | 'ticket' | 'transport' | 'shopping' | 'other';
}

export interface FlightInfo {
  type: 'outbound' | 'inbound';
  airline: string;
  flightNo: string;
  route: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
}
