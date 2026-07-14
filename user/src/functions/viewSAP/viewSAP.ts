import { Modal, modalFooter } from '../../components/base-components/Modal';
import { configs } from '../../configs';
import { apiGet } from '../../services/api.service';
import { getStorageData } from '../../utils/handleStorage';
import { viewSapModalContent } from './viewSapModalContent';

export function viewSAP() {
  Modal({
    title: 'Consultar SAP',
    content: viewSapModalContent(),
    centered: true,
    footer: modalFooter({
      btns: [
        {
          id: 'cancelModal',
          label: 'Retornar',
          color: 'secondary',
          additionalProps: 'data-bs-dismiss="modal"',
        },
        // {
        //   id: 'search',
        //   label: 'Buscar',
        //   color: 'success',
        // },
      ],
    }),
  });

  const carIdIpt = <HTMLInputElement>document.getElementById('carId')!;

  const carId = getStorageData(configs.carIdKey);

  if (carId) {
    carIdIpt.value = carId;

    getSAPData(carId);
  }

  carIdIpt.addEventListener('keyup', () => {
    getSAPData(carIdIpt.value);
  });
}

async function getSAPData(carId: string) {
  const SAPNumberIpt = <HTMLInputElement>document.getElementById('SAPNumber')!;
  const dateIpt = <HTMLInputElement>document.getElementById('date')!;
  const expireIpt = <HTMLInputElement>document.getElementById('expire')!;

  await apiGet(`/saps/latest?carId=${carId}`)
    .then((data) => {
      if (!data) {
        SAPNumberIpt.value = 'Não encontrado';
      } else {
        SAPNumberIpt.value = data.sap.number;

        dateIpt.value = new Date(data.sap.createdAt).toISOString().split('T')[0];
        expireIpt.value = new Date(data.sap.expireAt).toISOString().split('T')[0];
      }
    })
    .catch(() => {
      SAPNumberIpt.value = 'Não encontrado';

      dateIpt.value = '';
      expireIpt.value = '';
    });
}
