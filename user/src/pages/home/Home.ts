import { Button } from '../../components/base-components/Button';

export function Home() {
  console.log('Home page');

  let line = '';

  line += `
<div class="container">
  <div class="d-flex flex-column align-items-center justify-content-center" style="height: 100vh;">

    ${Button({
      id: 'add-exit',
      color: 'primary',
      label: 'Registrar Diário',
      additionalClass: 'mb-3 w-100 fw-bold',
    })}

    ${Button({
      id: 'order-SAP',
      color: 'primary',
      label: 'Registrar Pedido SAP',
      additionalClass: 'mb-3 w-100 fw-bold',
    })}

    ${Button({
      id: 'view-SAP',
      color: 'primary',
      label: 'Consultar SAP',
      additionalClass: 'mb-3 w-100 fw-bold',
    })}

    ${Button({
      id: 'add-checklist',
      color: 'primary',
      label: 'Registrar Checklist',
      additionalClass: 'w-100 fw-bold',
    })}

  </div>
</div>`;

  return line;
}
