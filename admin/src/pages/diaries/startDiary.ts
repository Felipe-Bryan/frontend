import { Root } from '../../components/base-components/Root';
import { apiGet } from '../../services/api.service';
import { Diary } from './components/Diary';

export function startDiary() {
  Root.innerHTML = Diary();

  apiGet('/diaries').then((data) => {
    console.log(data);
  });
}
