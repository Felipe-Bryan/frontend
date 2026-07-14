import { Navbar } from '../../components/Navbar';

export function Home() {
  console.log('Home page');

  let line = '';

  line += Navbar();

  line += `<div class="container"></div>`;

  return line;
}
