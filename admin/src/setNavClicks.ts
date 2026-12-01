import { clickHandler } from './utils/clickHandler';
import { startSap } from './pages/sap/startSap';
import { startDiary } from './pages/diaries/startDiary';

export function setNavClicks() {
  const diariesLink = document.getElementById('diaries')!;

  clickHandler({
    element: diariesLink,
    function: () => startDiary(),
  });

  const sapLink = document.getElementById('sap')!;

  clickHandler({
    element: sapLink,
    function: () => startSap(),
  });
}
