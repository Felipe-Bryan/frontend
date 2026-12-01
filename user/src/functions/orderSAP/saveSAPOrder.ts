import { alertModal } from '../../components/alertModal';
import { modalClose } from '../../components/base-components/Modal';
import { configs } from '../../configs';
import { apiPost } from '../../services/api.service';
import { SAPOrder } from '../../types/SAPOrder';
import { saveToStorage } from '../../utils/handleStorage';

export async function saveSAPOrder() {
  const driverIdIpt = <HTMLInputElement>document.getElementById('driverId');
  const driverNameIpt = <HTMLInputElement>document.getElementById('driverName');
  const carIdIpt = <HTMLInputElement>document.getElementById('carId');
  const fuelTypeIpt = document.querySelector<HTMLInputElement>('input[name="fuelType"]:checked')!;

  const sapOrder: SAPOrder = {
    driverId: driverIdIpt.value,
    driverName: driverNameIpt.value,
    carId: carIdIpt.value,
    fuelType: fuelTypeIpt.value as 'Gasolina' | 'Etanol' | 'Diesel' | 'Arla',
  };

  await apiPost('/sap-orders', sapOrder)
    .then((data) => {
      saveToStorage(configs.driverIdKey, sapOrder.driverId);
      saveToStorage(configs.driverNameKey, sapOrder.driverName);
      saveToStorage(configs.carIdKey, sapOrder.carId);
      saveToStorage(configs.fuelTypeKey, sapOrder.fuelType);

      modalClose();

      alertModal({
        title: 'Sucesso',
        content: 'Pedido SAP salvo com sucesso!',
      });
    })
    .catch((err) => {
      modalClose();

      console.log(err.status);

      if (err.status === 409) {
        alertModal({
          title: 'Atenção!',
          content: `<p>Este veículo já possui um pedido SAP em aberto para este tipo de combustível.</p>`,
        });
      } else {
        alertModal({
          title: 'Atenção!',
          content: `<p>Falha ao enviar pedido de SAP</p></br><p>${err}</p>`,
        });
      }
    });
}
