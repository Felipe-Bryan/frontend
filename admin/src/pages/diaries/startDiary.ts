import { Root } from '../../components/base-components/Root';
import { apiGet } from '../../services/api.service';
import { setNavClicks } from '../../setNavClicks';
import { DiaryType } from '../../types/Diary';
import { handleActivePage } from '../../utils/handleActivePage';
import { saveToStorage } from '../../utils/handleStorage';
import { Diary } from './components/Diary';
import { dateFilter, vehicleFilter } from './functions/filters';

export function startDiary() {
  Root.innerHTML = Diary();

  setNavClicks();

  handleActivePage('diaries');

  const pageContent = document.getElementById('pageContent')!;

  apiGet('/diaries')
    .then((data) => {
      const diaries: DiaryType[] = data.diaries;

      saveToStorage('diaries', diaries);
    })
    .catch(() => {
      console.log('Erro ao buscar diários');
    });

  const dateFilterIpt = <HTMLInputElement>document.getElementById('dateFilter');

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  dateFilterIpt.value = yesterday.toLocaleDateString('en-CA');

  dateFilter(dateFilterIpt.value.split('T')[0], pageContent);

  dateFilterIpt.addEventListener('change', () => {
    dateFilter(dateFilterIpt.value.split('T')[0], pageContent);
  });

  const vehicleFilterIpt = <HTMLInputElement>document.getElementById('vehicleFilter');

  vehicleFilterIpt.addEventListener('change', () => {
    vehicleFilter(vehicleFilterIpt.value, pageContent);
  });
}
