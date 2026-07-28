import React, { useState, useEffect } from 'react';
import { Camera, Trash2, Plus, X, Image as ImageIcon } from 'lucide-react';
import { getStationPhotos, saveStationPhoto, deleteStationPhoto } from '../utils/photoStorage';

interface StationPhotoSectionProps {
  stationId: string;
  stationTitle: string;
}

export const StationPhotoSection: React.FC<StationPhotoSectionProps> = ({ stationId, stationTitle }) => {
  const [photos, setPhotos] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setPhotos(getStationPhotos(stationId));
  }, [stationId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (photos.length >= 3) {
      alert('每站最多可新增 3 張照片喔！');
      return;
    }

    // Resize image to keep base64 lightweight for localStorage
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);

        if (saveStationPhoto(stationId, dataUrl)) {
          setPhotos(getStationPhotos(stationId));
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDelete = (index: number) => {
    deleteStationPhoto(stationId, index);
    setPhotos(getStationPhotos(stationId));
  };

  return (
    <div className="mt-3 pt-2.5 border-t border-[#E8E2D5]/70">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-bold text-[#8A7E72] flex items-center gap-1">
          <Camera className="w-3.5 h-3.5 text-[#FF7E29]" />
          旅遊相片日誌 ({photos.length}/3)
        </span>

        {photos.length < 3 && (
          <label className="cursor-pointer inline-flex items-center gap-1 bg-[#FFF8F0] text-[#FF7E29] hover:bg-[#FFE0CB] text-[11px] font-bold px-2.5 py-1 rounded-xl border border-[#FF7E29]/30 active:scale-95 transition-all">
            <Plus className="w-3.5 h-3.5" />
            <span>新增相片</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        )}
      </div>

      {photos.length === 0 ? (
        <label className="cursor-pointer border-2 border-dashed border-[#E0D7C6] bg-[#FAF8F5]/80 hover:bg-[#F3EEE6] rounded-xl p-2.5 flex items-center justify-center text-xs text-[#A09486] gap-1.5 transition-colors">
          <ImageIcon className="w-4 h-4 text-[#C4B9AA]" />
          <span>點擊記錄 {stationTitle} 的精彩時刻 (最多3張)</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((src, idx) => (
            <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-[#E8E2D5] bg-slate-100 shadow-sm">
              <img
                src={src}
                alt={`${stationTitle} ${idx + 1}`}
                onClick={() => setSelectedImage(src)}
                className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(idx);
                }}
                className="absolute top-1 right-1 bg-black/60 hover:bg-red-600 text-white p-1 rounded-full text-xs shadow transition-colors"
                title="刪除相片"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-lg w-full max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white bg-white/20 p-2 rounded-full hover:bg-white/40"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage}
              alt="Enlarged station photo"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/20"
            />
            <p className="text-center text-white text-xs mt-2 font-medium">{stationTitle}</p>
          </div>
        </div>
      )}
    </div>
  );
};
