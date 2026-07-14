import { alertModal } from '../../components/alertModal';
import { modalClose } from '../../components/base-components/Modal';
import { apiPost } from '../../services/api.service';
import { Diary } from '../../types/Diary';
import { invalidateInput } from '../../utils/invalidateInput';

export async function saveDiary() {
  const driverIdIpt = <HTMLInputElement>document.getElementById('driverId')!;
  const driverNameIpt = <HTMLInputElement>document.getElementById('driverName');
  const dateIpt = <HTMLInputElement>document.getElementById('date');
  const hourExitIpt = <HTMLInputElement>document.getElementById('hourExit');
  const hourReturnIpt = <HTMLInputElement>document.getElementById('hourReturn');
  const carIdIpt = <HTMLInputElement>document.getElementById('carId');
  const kmExitIpt = <HTMLInputElement>document.getElementById('kmExit')!;
  const kmReturnIpt = <HTMLInputElement>document.getElementById('kmReturn')!;
  const fuelExitIpt = document.querySelector<HTMLInputElement>('input[name="fuelExit"]:checked')!;
  const fuelReturnIpt = document.querySelector<HTMLInputElement>('input[name="fuelReturn"]:checked')!;
  const observationsIpt = <HTMLInputElement>document.getElementById('observations');

  const driverId = driverIdIpt.value.trim();
  const driverName = driverNameIpt.value.trim();
  const date = dateIpt.value.trim();
  const hourExit = hourExitIpt.value.trim();
  const hourReturn = hourReturnIpt.value.trim();
  const carId = carIdIpt.value.trim();
  const kmExit = kmExitIpt.value.trim();
  const kmReturn = kmReturnIpt.value.trim();
  const observations = observationsIpt.value.trim();

  const diary: Diary = {
    driverId,
    driverName,
    date,
    hourExit,
    hourReturn,
    carId,
    kmExit,
    kmReturn,
    fuelExit: fuelExitIpt.value,
    fuelReturn: fuelReturnIpt.value,
    observations,
  };

  if (diary.driverId === '') {
    invalidateInput(driverIdIpt);

    return;
  }

  if (diary.driverName === '') {
    invalidateInput(driverNameIpt);

    return;
  }

  if (diary.date === '') {
    invalidateInput(dateIpt);

    return;
  }

  if (diary.hourExit === '') {
    invalidateInput(hourExitIpt);

    return;
  }

  if (diary.carId === '') {
    invalidateInput(carIdIpt);

    return;
  }

  if (diary.kmExit === '') {
    invalidateInput(kmExitIpt);

    return;
  }

  if (diary.kmReturn === '') {
    diary.kmReturn = '0';
    diary.hourReturn = '-';
    diary.fuelReturn = '-';
  }

  if (observations === '') {
    diary.observations = '-';
  }

  console.log(diary);

  await apiPost('/diaries', diary)
    .then((data) => {
      console.log(data);

      modalClose();

      alertModal({
        title: 'Sucesso',
        content: 'Diário iniciado com sucesso!',
      });
    })
    .catch(() => {
      alert('Erro ao iniciar diário. Tente novamente mais tarde.');
    });

  // await apiPost('/diaries', diary)
  //   .then((data) => {
  //     saveToStorage('driverId', diary.driverId);
  //     saveToStorage('driverName', diary.driverName);
  //     saveToStorage('carId', diary.carId);

  //     let msg = '';

  //     if (type === 'exit') {
  //       msg = 'Saída registrada com sucesso!';
  //     } else {
  //       msg = 'Retorno registrado com sucesso!';
  //     }

  //     modalClose();

  //     alertModal({
  //       title: 'Sucesso',
  //       content: msg,
  //     });
  //   })
  //   .catch((err) => {
  //     modalClose();

  //     let msg = '';

  //     if (type === 'exit') {
  //       msg = `<p>Falha ao registrar saída!</p><br><p>${err}</p>`;
  //     } else {
  //       msg = `<p>Falha ao registrar retorno!</p><br><p>${err}</p>`;
  //     }

  //     alertModal({
  //       title: 'Atenção!',
  //       content: msg,
  //     });
  //   });
}
