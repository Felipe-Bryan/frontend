import { FloatingLabel } from '../../components/base-components/FloatingLabel';

export function viewSapModalContent() {
  let line = `<div class="container">`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;

  line += FloatingLabel({
    id: 'carId',
    title: 'Prefixo',
    type: 'number',
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;
  line += `<div class="col-12">`;

  line += FloatingLabel({
    id: 'SAPNumber',
    title: 'Número do SAP',
    type: 'text',
    disabled: true,
  });

  line += `</div>`;
  line += `</div>`;

  line += `<div class="row">`;

  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'date',
    title: 'Registrado em',
    type: 'date',
    disabled: true,
  });
  line += `</div>`;

  line += `<div class="col-6">`;
  line += FloatingLabel({
    id: 'expire',
    title: 'Valido até',
    type: 'date',
    disabled: true,
  });
  line += `</div>`;

  line += `</div>`;
  line += `</div>`;

  return line;
}
