import { Navbar } from '../../../components/Navbar';

export function Sap() {
  let line = '';

  line += Navbar();

  line += `
    <div class="d-flex align-items-center justify-content-between p-2">
      <div></div>

      <div class="d-flex justify-content-end">
        
        <div class="btn-group" role="group" aria-label="Basic radio toggle button group">
            <input type="radio" class="btn-check" name="sapFilter" id="sapOrders" autocomplete="off" checked>
            <label class="btn btn-outline-primary" for="sapOrders">Novos</label>

            <input type="radio" class="btn-check" name="sapFilter" id="sapAttended" autocomplete="off">
            <label class="btn btn-outline-primary" for="sapAttended">Atendidos</label>

            <input type="radio" class="btn-check" name="sapFilter" id="sapAll" autocomplete="off">
            <label class="btn btn-outline-primary" for="sapAll">Todos</label>
        </div>

      </div>
    </div>

    <div class="container" id="pageContent"></div>`;

  return line;
}
