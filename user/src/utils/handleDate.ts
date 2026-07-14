export function getTodayString() {
  const today = new Date().getDate();

  let todayString = '';

  if (today < 10) {
    todayString = '0' + today;
  } else {
    todayString = String(today);
  }

  return todayString;
}

export function getMonthString() {
  const meses = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

  const month = meses[new Date().getMonth()];

  return month;
}

export function getYearString() {
  return new Date().getFullYear();
}

export function getWeekDay(): string {
  const semana = ['Domingo', 'Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado'];

  return semana[new Date().getDay()];
}

export function getHourString() {
  const hour = new Date().getHours();
  const min = new Date().getMinutes();

  if (hour < 10 && min < 10) {
    return `0${hour}:0${min}`;
  } else if (hour < 10 && min >= 10) {
    return `0${hour}:${min}`;
  } else if (hour >= 10 && min < 10) {
    return `${hour}:0${min}`;
  } else {
    return `${hour}:${min}`;
  }
}

export function fullTimeString() {
  return `${getWeekDay()} - ${getTodayString()}/${getMonthString()}/${getYearString()} ${getHourString()}`;
}

export function dateString() {
  return `${getYearString()}-${getMonthString()}-${getTodayString()}`;
}

export function dateStringConvert(date: string) {
  return `${date[8]}${date[9]}/${date[5]}${date[6]}/${date[0]}${date[1]}${date[2]}${date[3]}`;
}

export function inputDateString(date: string) {
  return `${date[6]}${date[7]}${date[8]}${date[9]}-${date[3]}${date[4]}-${date[0]}${date[1]}`;
}
