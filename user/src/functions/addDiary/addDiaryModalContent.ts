import { FloatingLabel } from '../../components/base-components/FloatingLabel';
import { Radio } from '../../components/base-components/Radio';
import { TextArea } from '../../components/base-components/TextArea';
import { dateString, getHourString } from '../../utils/handleDate';

export function addDiaryModalContent() {
  let line = `<div class="container">`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;
  line += FloatingLabel({
    id: 'driverId',
    title: 'Matrícula',
    type: 'text',
  });
  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;
  line += FloatingLabel({
    id: 'driverName',
    title: 'Nome do Motorista',
    type: 'text',
  });
  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'date',
    title: 'Data',
    type: 'date',
    value: dateString(),
  });
  line += `</div>`;

  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'carId',
    title: 'Prefixo',
    type: 'text',
  });
  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'hourExit',
    title: 'Hora da saída',
    type: 'time',
    value: getHourString(), // criar função para verificar horario salvo no storage ou db
  });
  line += `</div>`;

  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'hourReturn',
    title: 'Hora do retorno',
    type: 'time',
    value: getHourString(),
  });
  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'kmExit',
    title: 'KM da saída',
    type: 'number',
    // value: --- criar função para verificar km salvo no storage ou db
  });
  line += `</div>`;

  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'kmReturn',
    title: 'KM do retorno',
    type: 'number',
  });
  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mx-2">`;
  line += `<div class="col-12">`;

  line += `<div class="fw-bold fs-6">Nível de Combustível na saída</div>`;

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mb-2">`;
  line += `<div class="col-12">`;
  line += Radio({
    id: 'fuelExit',
    label: '1/4',
    inline: true,
    sequency: 0,
    value: '1/4',
    checked: true,
  });

  line += Radio({
    id: 'fuelExit',
    label: '2/4',
    inline: true,
    sequency: 1,
    value: '2/4',
  });

  line += Radio({
    id: 'fuelExit',
    label: '3/4',
    inline: true,
    sequency: 2,
    value: '3/4',
  });

  line += Radio({
    id: 'fuelExit',
    label: '4/4',
    inline: true,
    sequency: 3,
    value: '4/4',
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mx-2">`;
  line += `<div class="col-12">`;

  line += `<div class="fw-bold fs-6">Nível de Combustível no retorno</div>`;

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mb-2">`;
  line += `<div class="col-12">`;
  line += Radio({
    id: 'fuelReturn',
    label: '1/4',
    inline: true,
    sequency: 0,
    value: '1/4',
    checked: true,
  });

  line += Radio({
    id: 'fuelReturn',
    label: '2/4',
    inline: true,
    sequency: 1,
    value: '2/4',
  });

  line += Radio({
    id: 'fuelReturn',
    label: '3/4',
    inline: true,
    sequency: 2,
    value: '3/4',
  });

  line += Radio({
    id: 'fuelReturn',
    label: '4/4',
    inline: true,
    sequency: 3,
    value: '4/4',
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;
  line += TextArea({
    id: 'observations',
    label: 'Observações:',
    value: '-',
    placeholder: 'Alguma informação adicional?',
  });
  line += `</div>`;
  line += `</div>`;

  line += `</div>`;

  return line;
}
