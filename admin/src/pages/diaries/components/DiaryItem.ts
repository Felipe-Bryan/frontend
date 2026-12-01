import { DiaryType } from '../../../types/Diary';
import { dateStringConvert } from '../../../utils/handleDate';

export function DiaryItem(diary: DiaryType) {
  return `
<div class="diaryItem">
    <div class="row">
        <div class="col-2 border ps-2"><b>Veículo:</b> ${diary.carId}</div>
        <div class="col-2 border text-center"><b>Data:</b> ${dateStringConvert(diary.date)}</div>
        <div class="col-6 border ps-2"><b>Motorista:</b> ${diary.driverName}</div>
        <div class="col-2 text-center border"><b>Matrícula:</b> ${diary.driverId}</div>
    </div>
    <div class="row">
        <div class="col border-top border-start border-bottom ps-2"><b>Hora início:</b> ${diary.hourExit}</div>
        <div class="col border-top border-bottom"><b>Km início:</b> ${diary.kmExit}</div>
        <div class="col border-top border-bottom border-end"><b>Combustível:</b> ${diary.fuelExit}</div>
        <div class="col border-top border-start border-bottom ps-2"><b>Hora Fim:</b> ${diary.hourReturn}</div>
        <div class="col border-top border-bottom"><b>Km Fim:</b> ${diary.kmReturn}</div>
        <div class="col border-top border-bottom border-end"><b>Combustível:</b> ${diary.fuelReturn}</div>
    </div>
    <div class="row">
        <div class="col border ps-2">
        <b>Observações:</b> ${diary.observations}
        </div>
    </div>
</div>`;
}
