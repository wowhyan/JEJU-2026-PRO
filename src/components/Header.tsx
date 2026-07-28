import React, { useState } from 'react';
import { Plane, ChevronDown, ChevronUp, Calendar, Users, MapPin } from 'lucide-react';
import { FLIGHT_INFOS } from '../data/itineraryData';

export const Header: React.FC = () => {
  const [showFlightDetails, setShowFlightDetails] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8E2D5] px-4 pt-3 pb-2 transition-all">
      <div className="max-w-md mx-auto">
        {/* Title & Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl animate-bounce" role="img" aria-label="tangerine">🍊</span>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-lg font-bold text-[#3D352E] tracking-tight">濟州島三代同堂</h1>
                <span className="text-[10px] font-semibold bg-[#FF7E29]/15 text-[#FF7E29] px-2 py-0.5 rounded-full border border-[#FF7E29]/30">
                  5日遊
                </span>
              </div>
              <p className="text-xs text-[#8A7E72] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#FF7E29]" /> 2026/07/31 – 08/04
                <Users className="w-3 h-3 text-[#FF7E29] ml-1" /> 3組家庭
              </p>
            </div>
          </div>

          {/* Quick flight toggle button */}
          <button
            onClick={() => setShowFlightDetails(!showFlightDetails)}
            className="flex items-center gap-1 bg-[#F0EAD6] active:scale-95 text-[#5C5247] px-2.5 py-1.5 rounded-xl text-xs font-medium border border-[#E0D7C6] transition-transform"
          >
            <Plane className="w-3.5 h-3.5 text-[#FF7E29]" />
            <span>航班</span>
            {showFlightDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {/* Collapsible Flight Info Banner */}
        {showFlightDetails && (
          <div className="mt-2.5 bg-[#FFF] rounded-2xl p-3 border border-[#E8E2D5] shadow-sm animate-in fade-in duration-200">
            <div className="text-xs font-bold text-[#3D352E] border-b border-[#F0EAD6] pb-1.5 mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Plane className="w-3.5 h-3.5 text-[#FF7E29]" /> 台灣虎航 (Tigerair Taiwan) 航班資訊
              </span>
              <span className="text-[10px] text-[#8A7E72] font-normal">已預訂 9人座包車接送</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {FLIGHT_INFOS.map((f, i) => (
                <div key={i} className="bg-[#FAF8F5] p-2 rounded-xl border border-[#E8E2D5]">
                  <div className="flex items-center justify-between font-bold text-[#FF7E29]">
                    <span>{f.type === 'outbound' ? '去程 🛫' : '回程 🛬'} {f.flightNo}</span>
                  </div>
                  <div className="text-[#3D352E] font-medium mt-0.5">{f.route}</div>
                  <div className="text-[#8A7E72] text-[11px] mt-1">
                    <div>{f.date}</div>
                    <div className="font-semibold text-[#5C5247]">{f.departureTime} ➔ {f.arrivalTime}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
