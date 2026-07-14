import { FloatingLabel } from '../../components/base-components/FloatingLabel';
import { Radio } from '../../components/base-components/Radio';

export function orderSAPModalContent() {
  let line = '';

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
    title: 'Solicitante',
    type: 'text',
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;

  line += FloatingLabel({
    id: 'carId',
    title: 'Prefixo',
    type: 'text',
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mx-2">`;
  line += `<div class="col-12">`;

  line += `<div class="fw-bold fs-6">Combustível</div>`;

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row text-center mb-2">`;
  line += `<div class="col-12">`;

  line += Radio({
    id: 'fuelType',
    label: 'Gasolina',
    inline: true,
    sequency: 0,
    value: 'Gasolina',
    checked: true,
  });

  line += Radio({
    id: 'fuelType',
    label: 'Etanol',
    inline: true,
    sequency: 1,
    value: 'Etanol',
  });

  line += Radio({
    id: 'fuelType',
    label: 'Diesel',
    inline: true,
    sequency: 2,
    value: 'Diesel',
  });

  line += Radio({
    id: 'fuelType',
    label: 'Arla',
    inline: true,
    sequency: 3,
    value: 'Arla',
  });

  line += `</div>`;
  line += `</div>`;

  return line;
}
