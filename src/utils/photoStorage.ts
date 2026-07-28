// Utility for storing station photos in localStorage

export interface StationPhotos {
  [stationId: string]: string[]; // array of base64 strings (max 3)
}

const STORAGE_KEY = 'jeju_station_photos';

export const getStationPhotos = (stationId: string): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: StationPhotos = JSON.parse(raw);
    return parsed[stationId] || [];
  } catch (e) {
    console.error('Failed to read photos from localStorage', e);
    return [];
  }
};

export const saveStationPhoto = (stationId: string, base64Photo: string): boolean => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: StationPhotos = raw ? JSON.parse(raw) : {};
    const current = parsed[stationId] || [];
    if (current.length >= 3) {
      alert('每個景點最多新增 3 張照片喔！');
      return false;
    }
    parsed[stationId] = [...current, base64Photo];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    return true;
  } catch (e) {
    console.error('Failed to save photo', e);
    alert('圖片儲存失敗，可能超過瀏覽器暫存限制！');
    return false;
  }
};

export const deleteStationPhoto = (stationId: string, index: number) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: StationPhotos = JSON.parse(raw);
    const current = parsed[stationId] || [];
    current.splice(index, 1);
    parsed[stationId] = current;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.error('Failed to delete photo', e);
  }
};
