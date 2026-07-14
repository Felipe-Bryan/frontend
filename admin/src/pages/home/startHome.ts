import { Root } from '../../components/base-components/Root';
import { Home } from './Home';

export function startHome() {
  Root.innerHTML = Home();
}
