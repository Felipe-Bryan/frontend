export function Navbar() {
  return `
   <nav class="navbar navbar-expand-lg bg-body-tertiary p-0 m-0 sticky-top border-bottom">
      <div class="container-fluid">
        <a class="navbar-brand p-0 py-1 m-0">
          <img class="m-0 p-0" src="./dist/assets/img/novalogo.svg" alt="Logo" width="60" height="45" />
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link" id="">Diários</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" id="">Veículos</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" id="">Motoristas</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" id="">Gerenciar SAP</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;
}
