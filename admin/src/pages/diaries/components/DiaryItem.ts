import { Diary } from '../../../types/Diary';

export function DiaryItem(itemExit: Diary, itemReturn?: Diary) {
  return `
<div class="diaryItem">
    <div class="row">
        <div class="col-2 border ps-2"><b>Veículo:</b> 1128</div>
        <div class="col-2 border text-center"><b>Data:</b> 01/01/2026</div>
        <div class="col-6 border ps-2"><b>Motorista:</b> Felipe</div>
        <div class="col-2 text-center border"><b>Matrícula:</b> 25227</div>
    </div>
    <div class="row">
        <div class="col border-top border-start border-bottom ps-2"><b>Hora início:</b> 08:00</div>
        <div class="col border-top border-bottom"><b>Km início:</b> 123321</div>
        <div class="col border-top border-bottom border-end"><b>Combustível:</b> 3/4</div>
        <div class="col border-top border-start border-bottom ps-2"><b>Hora Fim:</b> 17:00</div>
        <div class="col border-top border-bottom"><b>Km Fim:</b> 123322</div>
        <div class="col border-top border-bottom border-end"><b>Combustível:</b> 3/4</div>
    </div>
    <div class="row">
        <div class="col border ps-2">
        <b>Observações:</b> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis hic eum ea, dolores
        alias quas eligendi architecto dolorum! Labore nemo ea consequatur cumque dicta maxime exercitationem
        voluptate fuga commodi soluta.
        </div>
    </div>
</div>`;
}
