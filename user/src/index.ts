import { alertModal } from './components/alertModal';
import { startHome } from './pages/home/startHome';
import { offline } from './pages/offline/offline';
import { apiGet } from './services/api.service';

async function startApp() {
  await apiGet('/health')
    .then(() => {
      startHome();
    })
    .catch(() => {
      alertModal({
        title: 'Servidor indisponível',
        content: 'O servidor está indisponível no momento, anote as informações e tente novamente mais tarde.',
      });

      offline();
    });
}

startApp();
