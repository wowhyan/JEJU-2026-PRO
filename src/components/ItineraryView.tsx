import React, { useState } from 'react';
import { ITINERARY_DAYS, MOCK_DAILY_WEATHER, FLIGHT_INFOS } from '../data/itineraryData';
import { GuideTag } from '../types';
import { StationPhotoSection } from './StationPhotoSection';
import {
  MapPin,
  CloudRain,
  Sun,
  Cloud,
  Car,
  Phone,
  AlertTriangle,
  Compass,
  ExternalLink,
  Sparkles,
  Utensils,
  ShoppingBag,
  Gift,
  HeartHandshake,
  Check,
  Copy,
  Plane,
  Megaphone,
  Bus,
} from 'lucide-react';

export const ItineraryView: React.FC = () => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [rainyDays, setRainyDays] = useState<Record<number, boolean>>({
    2: false,
    3: false,
  });
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const currentDayData = ITINERARY_DAYS.find((d) => d.dayNumber === activeDay)!;
  const isRainActive = !!rainyDays[activeDay];
  const stations = isRainActive && currentDayData.rainStations ? currentDayData.rainStations : currentDayData.normalStations;
  const currentWeather = MOCK_DAILY_WEATHER[activeDay];

  const toggleRainMode = (dayNum: number) => {
    setRainyDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum],
    }));
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const renderTagBadge = (tag: GuideTag, idx: number) => {
    let icon = <Utensils className="w-3 h-3" />;
    let style = 'bg-[#FF7E29]/10 text-[#FF7E29] border-[#FF7E29]/30';

    if (tag.type === 'must_eat') {
      icon = <Utensils className="w-3 h-3" />;
      style = 'bg-[#FF7E29]/15 text-[#D95F00] border-[#FF7E29]/40';
    } else if (tag.type === 'must_order') {
      icon = <Sparkles className="w-3 h-3" />;
      style = 'bg-[#E56A15]/15 text-[#C45000] border-[#E56A15]/40';
    } else if (tag.type === 'must_buy_gift') {
      icon = <Gift className="w-3 h-3" />;
      style = 'bg-[#2E8B57]/10 text-[#22663F] border-[#2E8B57]/30';
    } else if (tag.type === 'must_buy_item') {
      icon = <ShoppingBag className="w-3 h-3" />;
      style = 'bg-[#4B6BFB]/10 text-[#2B47C5] border-[#4B6BFB]/30';
    } else if (tag.type === 'kids_friendly') {
      icon = <HeartHandshake className="w-3 h-3 text-[#E05275]" />;
      style = 'bg-[#FFE2E8] text-[#9E2041] border-[#FFA2B8]';
    }

    return (
      <div
        key={idx}
        className={`p-2 rounded-xl border text-xs leading-relaxed flex items-start gap-1.5 font-medium ${style}`}
      >
        <div className="mt-0.5 shrink-0">{icon}</div>
        <div>
          <span className="font-bold mr-1">【{tag.label}】</span>
          <span>{tag.content}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 pb-20 max-w-md mx-auto">
      {/* Flight Information Banner (Top Pinned) */}
      <div className="bg-gradient-to-r from-[#FFFBF7] via-[#FAF6F0] to-[#FFFBF7] text-[#3D352E] p-3.5 rounded-2xl shadow-xs border border-[#E8E2D5]">
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-2 mb-2">
          <div className="flex items-center gap-1.5 font-bold text-xs text-[#D95F00]">
            <Plane className="w-4 h-4 text-[#FF7E29]" />
            <span>航班資訊 (台灣虎航 TPE ↔ CJU)</span>
          </div>
          <span className="text-[10px] bg-[#FF7E29]/10 border border-[#FF7E29]/20 px-2 py-0.5 rounded-full text-[#D95F00] font-medium">
            2026-07-31 ～ 2026-08-04
          </span>
        </div>
        <div className="grid grid-cols-1 gap-1.5 text-xs">
          {FLIGHT_INFOS.map((flight, idx) => (
            <div key={idx} className="flex items-center justify-between text-[11px] bg-white/80 p-2 rounded-xl border border-[#E8E2D5]/80">
              <span className="font-bold text-[#E56A15]">
                {flight.type === 'outbound' ? '去程' : '回程'}：{flight.flightNo}
              </span>
              <span className="text-[#5C5247] font-mono font-medium">{flight.route.replace('✈️', '➔')}</span>
              <span className="text-[#8A7E72] font-semibold">{flight.departureTime} - {flight.arrivalTime}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Day Selector Horizontal Scroll Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
        {ITINERARY_DAYS.map((day) => {
          const isActive = day.dayNumber === activeDay;
          const isRainOn = rainyDays[day.dayNumber];

          return (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`flex-shrink-0 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all duration-200 active:scale-95 flex flex-col items-center gap-0.5 ${
                isActive
                  ? 'bg-[#FF7E29] text-white shadow-md shadow-[#FF7E29]/20'
                  : 'bg-white text-[#5C5247] border border-[#E8E2D5] hover:bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-center gap-1">
                <span>Day {day.dayNumber}</span>
                {isRainOn && <CloudRain className="w-3 h-3 text-cyan-200 animate-bounce" />}
              </div>
              <span className={`text-[10px] font-normal ${isActive ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                {day.date.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Weather Forecast Block */}
      {currentWeather && (
        <div className="bg-gradient-to-br from-[#FFF9F2] via-[#FAF6F0] to-[#F0EAD6] p-3.5 rounded-2xl border border-[#E8E2D5] shadow-xs flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/90 rounded-2xl shadow-xs border border-[#E8E2D5]/80">
              {currentWeather.condition === 'sunny' && <Sun className="w-7 h-7 text-[#FF7E29]" />}
              {currentWeather.condition === 'partly_cloudy' && <Cloud className="w-7 h-7 text-[#FF9854]" />}
              {currentWeather.condition === 'rainy' && <CloudRain className="w-7 h-7 text-blue-500 animate-bounce" />}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[#3D352E]">{currentWeather.conditionText}</span>
                <span className="text-xs font-semibold text-[#FF7E29] bg-[#FF7E29]/10 px-2 py-0.5 rounded-md">
                  {currentWeather.temp}°C
                </span>
              </div>
              <p className="text-[11px] text-[#8A7E72] mt-0.5">
                高 {currentWeather.high}° / 低 {currentWeather.low}° • 降雨 {currentWeather.pop}% • 濕度 {currentWeather.humidity}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Weather tip banner */}
      {currentWeather && (
        <div className="text-[11px] bg-[#FFF8F0] border border-[#FFE0CB] text-[#6E5A48] p-2.5 rounded-xl flex items-start gap-1.5">
          <span className="text-sm">💡</span>
          <span className="leading-relaxed">{currentWeather.tip}</span>
        </div>
      )}

      {/* Day Title & Rainy Alternative Toggle */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D5] shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#FF7E29] bg-[#FF7E29]/15 px-2.5 py-0.5 rounded-full border border-[#FF7E29]/20">
              {currentDayData.date}
            </span>
            <h2 className="text-base font-bold text-[#3D352E] mt-1">{currentDayData.title}</h2>
          </div>

          {/* Rainy Toggle Button */}
          {currentDayData.hasRainAlternative && (
            <button
              onClick={() => toggleRainMode(currentDayData.dayNumber)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95 flex items-center gap-1.5 shadow-xs ${
                isRainActive
                  ? 'bg-blue-600 text-white border-blue-700 shadow-blue-500/20'
                  : 'bg-[#FFF8F0] text-[#FF7E29] border-[#FF7E29]/40 hover:bg-[#FFE0CB]'
              }`}
            >
              <CloudRain className={`w-3.5 h-3.5 ${isRainActive ? 'animate-bounce' : ''}`} />
              <span>{isRainActive ? '雨天備案已啟用' : '雨天備案切換'}</span>
            </button>
          )}
        </div>

        <p className="text-xs text-[#6E6357]">{currentDayData.subTitle}</p>

        {/* Rain mode active notice */}
        {isRainActive && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <CloudRain className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{currentDayData.rainNotice}</span>
          </div>
        )}
      </div>

      {/* Copy notification badge */}
      {copiedText && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#3D352E] text-white text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-in fade-in">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>已複製 {copiedText}！</span>
        </div>
      )}

      {/* Timeline Station Cards */}
      <div className="space-y-4">
        {stations.map((station, idx) => (
          <React.Fragment key={station.id}>
            {/* Station Card */}
            <div className="bg-white rounded-2xl p-4 border border-[#E8E2D5] shadow-xs space-y-3 transition-all hover:border-[#FF7E29]/40">
              {/* Top Time Header */}
              <div className="flex items-center justify-between border-b border-[#F0EAD6] pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#FF7E29] bg-[#FF7E29]/10 px-2.5 py-0.5 rounded-lg border border-[#FF7E29]/20">
                    {station.timeRange}
                  </span>
                  <span className="text-[11px] font-semibold text-[#8A7E72] bg-[#FAF8F5] px-2 py-0.5 rounded-md border border-[#E8E2D5]">
                    {station.duration}
                  </span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="text-base font-bold text-[#3D352E] flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-[#FF7E29] shrink-0" />
                  {station.title}
                </h3>
                {station.subTitle && (
                  <p className="text-xs font-medium text-[#6E6357] mt-0.5">{station.subTitle}</p>
                )}
                {station.description && (
                  <p className="text-xs text-[#8A7E72] mt-1 bg-[#FAF8F5] p-2 rounded-xl border border-[#E8E2D5]">
                    {station.description}
                  </p>
                )}
              </div>

              {/* 🚌 司機接送通知 (Distinct Highlight Callout Box) */}
              {station.driverNotice && (
                <div className="bg-[#ECF5FC] border-2 border-[#B8DCFA] text-[#0A4A7A] p-3 rounded-xl text-xs space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#0066B3]">
                    <Bus className="w-4 h-4 text-[#0066B3] shrink-0 animate-pulse" />
                    <span>🚌 司機接送通知</span>
                  </div>
                  <p className="leading-relaxed font-semibold text-[#0B3C61]">{station.driverNotice}</p>
                </div>
              )}

              {/* 📣 導遊悄悄話 (Warm Secret Guide Note) */}
              {station.guideSecretNote && (
                <div className="bg-[#FFF8E8] border border-[#FFE2A3] text-[#7A5200] p-3 rounded-xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#D97706]">
                    <Megaphone className="w-4 h-4 text-[#D97706] shrink-0" />
                    <span>📣 導遊悄悄話</span>
                  </div>
                  <p className="leading-relaxed font-medium text-[#6B4600]">{station.guideSecretNote}</p>
                </div>
              )}

              {/* Critical Warning / Task Callout */}
              {station.criticalWarning && (
                <div className="bg-[#FFF4ED] border border-[#FFD0B0] text-[#D95F00] p-3 rounded-xl text-xs font-bold space-y-1">
                  <div className="flex items-center gap-1.5 text-[#FF7E29]">
                    <AlertTriangle className="w-4 h-4 shrink-0 animate-bounce" />
                    <span>導遊智慧提示 / 重要任務</span>
                  </div>
                  <p className="leading-relaxed text-[#8C3A00]">{station.criticalWarning}</p>
                </div>
              )}

              {/* 💡 導遊實用提示 & Guide Tags */}
              {station.guideTags && station.guideTags.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#8A7E72] flex items-center gap-1">
                    <span>💡 導遊實用提示</span>
                  </div>
                  {station.guideTags.map((tag, tIdx) => renderTagBadge(tag, tIdx))}
                </div>
              )}

              {/* Action Bar: Phone Call & NAVER Map Navigation Button */}
              <div className="flex items-center gap-2 pt-1">
                {station.naverMapSearchKey && (
                  <a
                    href={`https://map.naver.com/v5/search/${encodeURIComponent(station.naverMapSearchKey)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#03C75A] hover:bg-[#02b350] text-white font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>NAVER Map 導航</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                )}

                {station.phone && (
                  <a
                    href={`tel:${station.phone}`}
                    className="bg-[#F0EAD6] text-[#3D352E] hover:bg-[#E0D7C6] font-bold text-xs py-2 px-3 rounded-xl flex items-center gap-1 active:scale-95 transition-all border border-[#E0D7C6]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FF7E29]" />
                    <span>{station.phone}</span>
                  </a>
                )}

                {station.naverMapSearchKey && (
                  <button
                    onClick={() => copyToClipboard(station.naverMapSearchKey!, station.title)}
                    className="p-2 bg-[#FAF8F5] text-[#8A7E72] hover:text-[#3D352E] rounded-xl border border-[#E8E2D5] active:scale-95"
                    title="複製韓文名稱"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* 📍 順路鄰近點推薦 Translucent Block */}
              {station.nearbySpots && station.nearbySpots.length > 0 && (
                <div className="mt-3 bg-white/70 backdrop-blur-xs border border-[#E0D7C6] p-3 rounded-xl space-y-2 shadow-2xs">
                  <div className="text-xs font-bold text-[#FF7E29] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>📍 順路鄰近點推薦</span>
                  </div>

                  {station.nearbySpots.map((spot, sIdx) => (
                    <div key={sIdx} className="bg-white/90 p-2.5 rounded-lg border border-[#E8E2D5] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#3D352E]">{spot.name}</span>
                        {spot.driveTime && (
                          <span className="text-[10px] bg-[#F0EAD6] text-[#5C5247] px-1.5 py-0.5 rounded">
                            {spot.driveTime}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#6E6357] leading-relaxed">{spot.description}</p>

                      {spot.naverMapSearchKey && (
                        <a
                          href={`https://map.naver.com/v5/search/${encodeURIComponent(spot.naverMapSearchKey)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[#03C75A] font-bold hover:underline mt-1"
                        >
                          <span>開啟 NAVER Map</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Station Photo Upload / Log Section */}
              <StationPhotoSection stationId={station.id} stationTitle={station.title} />
            </div>

            {/* Drive duration connector indicator */}
            {station.driveTimeToNext && idx < stations.length - 1 && (
              <div className="flex items-center justify-center py-1">
                <div className="bg-[#FAF6F0] border border-[#E0D7C6] text-[#6E5A48] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                  <Car className="w-3.5 h-3.5 text-[#FF7E29]" />
                  <span>[車程：{station.driveTimeToNext}]</span>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
