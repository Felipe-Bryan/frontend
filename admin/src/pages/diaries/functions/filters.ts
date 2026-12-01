import { DiaryType } from '../../../types/Diary';
import { getStorageData } from '../../../utils/handleStorage';
import { DiaryItem } from '../components/DiaryItem';

export function dateFilter(date: string, spot: HTMLElement) {
  const diaries: DiaryType[] = getStorageData('diaries') || [];

  const filteredDiaries = diaries.filter((diary) => diary.date.split('T')[0] === date);

  spot.innerHTML = filteredDiaries.map((diary) => DiaryItem(diary)).join('');
}

export function vehicleFilter(vehicleId: string, spot: HTMLElement) {
  const diaries: DiaryType[] = getStorageData('diaries') || [];

  const filteredDiaries = diaries.filter((diary) => diary.carId === vehicleId);

  spot.innerHTML = filteredDiaries.map((diary) => DiaryItem(diary)).join('');
}
