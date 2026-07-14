export interface SAPOrder {
  id?: string;
  driverId: string;
  driverName: string;
  carId: string;
  fuelType: 'Gasolina' | 'Etanol' | 'Diesel' | 'Arla';
}
