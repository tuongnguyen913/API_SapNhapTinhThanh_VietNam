export type UnitType = 'Tỉnh' | 'Thành phố trực thuộc TW' | 'Đặc khu kinh tế';
export type CommuneType = 'Phường' | 'Xã' | 'Thị trấn';

export interface AdministrativeUnit {
  id: number;
  newName: string;
  oldName?: string;
  type: UnitType;
  population: number; // People
  area: number; // Square km
  intro?: string;
  history?: string;
  geography?: string;
}

export interface Commune {
  id: number;
  name: string;
  type: CommuneType;
  belongToUnitId: number;
  population?: number;
}