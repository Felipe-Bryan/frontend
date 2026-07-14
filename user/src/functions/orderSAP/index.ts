import { Modal, modalClose, modalFooter } from '../../components/base-components/Modal';
import { configs } from '../../configs';
import { apiGet } from '../../services/api.service';
import { getStorageData } from '../../utils/handleStorage';
import { orderSAPModalContent } from './orderSAPModalContent';
import { saveSAPOrder } from './saveSAPOrder';

export function orderSAP() {
  Modal({
    title: 'Solicitar SAP',
    content: orderSAPModalContent(),
    centered: true,
    footer: modalFooter({
      btns: [
        {
          id: 'cancelModal',
          label: 'Retornar',
          color: 'secondary',
          additionalProps: 'data-bs-dismiss="modal"',
        },
        {
          id: 'saveOrder',
          label: 'Salvar Pedido',
          color: 'primary',
        },
      ],
    }),
  });

  document.getElementById('saveOrder')!.addEventListener('click', () => {
    saveSAPOrder();
  });

  const driverIdIpt = <HTMLInputElement>document.getElementById('driverId');
  const driverNameIpt = <HTMLInputElement>document.getElementById('driverName');
  const carIdIpt = <HTMLInputElement>document.getElementById('carId');

  const savedDriverId = getStorageData(configs.driverIdKey);
  const savedDriverName = getStorageData(configs.driverNameKey);
  const savedCarId = getStorageData(configs.carIdKey);
  const savedFuelType = getStorageData(configs.fuelTypeKey);

  if (savedDriverId) {
    driverIdIpt.value = savedDriverId;
  }

  if (savedDriverName) {
    driverNameIpt.value = savedDriverName;
  }

  if (savedCarId) {
    carIdIpt.value = savedCarId;
  }

  if (savedFuelType) {
    const fuelTypeInput = document.querySelector<HTMLInputElement>(`input[name="fuelType"][value="${savedFuelType}"]`);
    if (fuelTypeInput) {
      fuelTypeInput.checked = true;
    }
  }

  driverIdIpt.addEventListener('change', async () => {
    await apiGet(`/drivers/register/${driverIdIpt.value}`).then((data) => {
      if (data) {
        driverNameIpt.value = data.driver.name;
      } else {
        driverNameIpt.value = '';
      }
    });
  });
}
