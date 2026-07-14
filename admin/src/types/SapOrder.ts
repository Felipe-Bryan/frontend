export interface SapOrder {
  id: string;
  carId: string;
  driverId: string;
  driverName: string;
  fuelType: string;
  attended: boolean;
  createdAt: Date;
}
