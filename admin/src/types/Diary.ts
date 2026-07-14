export interface Diary {
  id: string;
  date: string;
  hour: string;
  carId: string;
  driverId: string;
  km: string;
  fuel: string;
  type: 'exit' | 'return';
  observations: string;
}
