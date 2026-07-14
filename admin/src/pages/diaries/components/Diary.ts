import { Navbar } from '../../../components/Navbar';

export function Diary() {
  let line = '';

  line += Navbar();

  line += `
    <div class="d-flex align-items-center justify-content-between p-2">
      <div>
        <h3>Diários</h3>
      </div>
      <div class="d-flex justify-content-end">
        <input type="date" class="form-control me-2" />
        <input type="number" class="form-control me-2" placeholder="Veículo" />
      </div>
    </div>

    <div class="container"></div>`;

  return line;
}
