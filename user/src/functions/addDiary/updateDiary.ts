import { alertModal } from '../../components/alertModal';
import { modalClose } from '../../components/base-components/Modal';
import { apiPatch } from '../../services/api.service';
import { Diary } from '../../types/Diary';
import { invalidateInput } from '../../utils/invalidateInput';

export async function updateDiary(diaryToUpdate: Diary) {
  const hourReturnIpt = <HTMLInputElement>document.getElementById('hourReturn');
  const kmReturnIpt = <HTMLInputElement>document.getElementById('kmReturn')!;
  const fuelReturnIpt = document.querySelector<HTMLInputElement>('input[name="fuelReturn"]:checked')!;
  const observationsIpt = <HTMLInputElement>document.getElementById('observations');

  diaryToUpdate.kmReturn = kmReturnIpt.value.trim();
  diaryToUpdate.hourReturn = hourReturnIpt.value.trim();
  diaryToUpdate.fuelReturn = fuelReturnIpt.value.trim();
  diaryToUpdate.observations = observationsIpt.value.trim();

  if (diaryToUpdate.kmReturn === '') {
    invalidateInput(kmReturnIpt);

    return;
  }

  if (diaryToUpdate.hourReturn === '') {
    invalidateInput(hourReturnIpt);

    return;
  }

  if (diaryToUpdate.fuelReturn === '') {
    invalidateInput(fuelReturnIpt);

    return;
  }

  await apiPatch(`/diaries/${diaryToUpdate.id}`, diaryToUpdate)
    .then(() => {
      modalClose();

      alertModal({
        title: 'Sucesso',
        content: 'Diário finalizado com sucesso!',
      });
    })
    .catch(() => {
      alert('Erro ao finlizar diário. Tente novamente mais tarde.');
    });
}
