import { Root } from '../../components/base-components/Root';

export function offline() {
  Root.innerHTML = `
<div class="container d-flex flex-column justify-content-center align-items-center vh-100">
    <h1 class="text-center mb-4">Servidor offline</h1>
    <div class="text-center mb-4">
        Anote as informações do diário manualmente e registre-as quando o servidor estiver online.
    </div>
</div>`;
}
