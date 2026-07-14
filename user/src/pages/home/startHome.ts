import { Root } from '../../components/base-components/Root';
import { addChecklist } from '../../functions/addChecklist/addChecklist';
import { addDiary } from '../../functions/addDiary';
import { orderSAP } from '../../functions/orderSAP';
import { viewSAP } from '../../functions/viewSAP/viewSAP';
import { clickHandler } from '../../utils/clickHandler';
import { Home } from './Home';

export function startHome() {
  Root.innerHTML = Home();

  const addExitButton = document.getElementById('add-exit')!;
  const orderSAPButton = document.getElementById('order-SAP')!;
  const viewSAPButton = document.getElementById('view-SAP')!;
  const addChecklistButton = document.getElementById('add-checklist')!;

  clickHandler({
    element: addExitButton,
    function: () => addDiary(),
  });

  clickHandler({
    element: orderSAPButton,
    function: () => orderSAP(),
  });

  clickHandler({
    element: viewSAPButton,
    function: () => viewSAP(),
  });

  clickHandler({
    element: addChecklistButton,
    function: () => addChecklist(),
  });
}
