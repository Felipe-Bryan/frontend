import { Modal, modalFooter } from '../../components/base-components/Modal';
import { configs } from '../../configs';
import { apiGet } from '../../services/api.service';
import { Diary } from '../../types/Diary';
import { clickHandler } from '../../utils/clickHandler';
import { getStorageData, saveToStorage } from '../../utils/handleStorage';
import { addDiaryModalContent } from './addDiaryModalContent';
import { saveDiary } from './saveDiary';
import { updateDiary } from './updateDiary';

export async function addDiary() {
  Modal({
    title: 'Registrar diário',
    content: addDiaryModalContent(),
    centered: true,
    footer: modalFooter({
      btns: [
        {
          id: 'cancelAddDiary',
          label: 'Cancelar',
          color: 'secondary',
          additionalProps: 'data-bs-dismiss="modal"',
        },
        {
          id: 'saveAddDiary',
          label: 'Salvar',
          color: 'primary',
        },
      ],
    }),
  });

  const saveAddDiaryBtn = <HTMLButtonElement>document.getElementById('saveAddDiary')!;

  const driverIdIpt = <HTMLInputElement>document.getElementById('driverId')!;
  const driverNameIpt = <HTMLInputElement>document.getElementById('driverName');
  const carIdIpt = <HTMLInputElement>document.getElementById('carId');

  const driverId = getStorageData(configs.driverIdKey);
  const driverName = getStorageData(configs.driverNameKey);
  const carId = getStorageData(configs.carIdKey);

  if (driverId) {
    driverIdIpt.value = driverId;
  }

  if (driverName) {
    driverNameIpt.value = driverName;
  }

  if (carId) {
    carIdIpt.value = carId;

    checkLastDiary(carId, saveAddDiaryBtn);
  }

  driverIdIpt.addEventListener('keyup', () => {
    saveToStorage(configs.driverIdKey, driverIdIpt.value);
  });

  driverNameIpt.addEventListener('keyup', () => {
    saveToStorage(configs.driverNameKey, driverNameIpt.value);
  });

  carIdIpt.addEventListener('keyup', () => {
    saveToStorage(configs.carIdKey, carIdIpt.value);

    checkLastDiary(carIdIpt.value, saveAddDiaryBtn);
  });

  // driverIdIpt.addEventListener('change', async () => {
  //   await apiGet(`/drivers/register/${driverIdIpt.value}`).then((data) => {
  //     if (data) {
  //       driverNameIpt.value = data.driver.name;
  //       saveToStorage(configs.driverIdKey, driverIdIpt.value);
  //       saveToStorage(configs.driverNameKey, data.driver.name);
  //     } else {
  //       driverNameIpt.value = '';
  //     }
  //   });
  // });

  // carIdIpt.addEventListener('change', async () => {
  //   await apiGet(`/cars/register/${carIdIpt.value}`)
  //     .then(() => {
  //       saveToStorage(configs.carIdKey, carIdIpt.value);

  //       saveAddDiaryBtn.disabled = false;
  //     })
  //     .catch(() => {
  //       alert('Prefixo inválido ou não cadastrado');

  //       saveAddDiaryBtn.disabled = true;

  //       return;
  //     });

  //   checkLastDiary(carIdIpt.value, saveAddDiaryBtn);
  // });
}

async function checkLastDiary(carId: string, saveBtn: HTMLButtonElement) {
  await apiGet(`/diaries/latest?carId=${carId}`)
    .then((data) => {
      const today = new Date().toISOString().split('T')[0];

      if (
        data &&
        data.diary &&
        data.diary.date.split('T')[0] === today &&
        data.diary.kmReturn === '0' &&
        data.diary.driverId === getStorageData(configs.driverIdKey)
      ) {
        const hourExitIpt = <HTMLInputElement>document.getElementById('hourExit')!;
        hourExitIpt.value = data.diary.hourExit;

        const kmExitIpt = <HTMLInputElement>document.getElementById('kmExit')!;
        kmExitIpt.value = data.diary.kmExit;

        const fuelExitIpt = document.querySelector<HTMLInputElement>(
          `input[name="fuelExit"][value="${data.diary.fuelExit}"]`,
        );

        if (fuelExitIpt) {
          fuelExitIpt.checked = true;
        }

        const observationsIpt = <HTMLInputElement>document.getElementById('observations');
        observationsIpt.value = data.diary.observations;

        clickHandler({
          element: saveBtn,
          function: () => updateDiary(data.diary as Diary),
        });
      } else {
        if (data && data.diary) {
          const kmExitIpt = <HTMLInputElement>document.getElementById('kmExit')!;
          kmExitIpt.value = data.diary.kmReturn;

          const fuelExitIpt = document.querySelector<HTMLInputElement>(
            `input[name="fuelExit"][value="${data.diary.fuelReturn}"]`,
          );

          if (fuelExitIpt) {
            fuelExitIpt.checked = true;
          }
        }

        clickHandler({
          element: saveBtn,
          function: () => saveDiary(),
        });
      }
    })
    .catch(() => {
      console.log('Nenhum diário encontrado');

      clickHandler({
        element: saveBtn,
        function: () => saveDiary(),
      });
    });
}
