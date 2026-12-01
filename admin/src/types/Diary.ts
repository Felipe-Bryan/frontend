export interface DiaryType {
  id?: string;
  driverId: string;
  driverName: string;
  date: string;
  hourExit: string;
  hourReturn?: string;
  carId: string;
  kmExit: string;
  kmReturn?: string;
  fuelExit: string;
  fuelReturn?: string;
  observations: string;
}
