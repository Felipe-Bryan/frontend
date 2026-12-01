import { Root } from '../../components/base-components/Root';
import { apiGet } from '../../services/api.service';
import { setNavClicks } from '../../setNavClicks';
import { handleActivePage } from '../../utils/handleActivePage';
import { Sap } from './components/Sap';

export function startSap() {
  Root.innerHTML = Sap();

  setNavClicks();

  handleActivePage('sap');

  const pageContent = document.getElementById('pageContent')!;

  apiGet('/sap-orders').then((data) => {
    console.log(data.sapOrders);
  });

  apiGet('/saps').then((data) => {
    console.log(data.saps);
  });

  const sapOrdersBtn = <HTMLInputElement>document.getElementById('sapOrders')!;
  const sapAttendedBtn = <HTMLInputElement>document.getElementById('sapAttended')!;
  const sapAllBtn = <HTMLInputElement>document.getElementById('sapAll')!;

  sapOrdersBtn.addEventListener('click', () => {
    console.log('Novos');
  });

  sapAttendedBtn.addEventListener('click', () => {
    console.log('Atendidos');
  });

  sapAllBtn.addEventListener('click', () => {
    console.log('Todos');
  });
}
