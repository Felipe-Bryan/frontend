import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3333/api',
});

export async function apiGet(url: string) {
  let result: any = '';

  await api.get(url).then((data) => {
    result = data.data;
  });

  return result;
}

export async function apiPost(url: string, body: any) {
  let result: any = '';

  await api.post(url, body).then((data) => {
    result = data.data;
  });

  return result;
}

export async function apiPatch(url: string, body: any) {
  let result: any = '';

  await api.patch(url, body).then((data) => {
    result = data.data;
  });

  return result;
}
