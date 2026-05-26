export const JEDI_CLASS: string[] = [
  "Youngling",
  "Padawan",
  "Knight",
  "Master",
  "Grand_Master",
  "Sith_Apprentice",
  "Sith_Lord"
] as const;

export const SHIP_CLASS: string[] = [
  "Scout",
  "Fighter",
  "Frigate",
  "Cruiser",
  "Destroyer",
  "Battleship",
  "Dreadnought"
] as const;

export const HOLOCRONE_CLASS: string[] = [
  "Common",
  "Rare",
  "Ancient",
  "Forbidden",
  "Legendary",
  "Sith_Relic",
  "Jedi_Archive"
] as const;

export const AFILIATION: string[] = [
  "República",
  "Imperio",
  "Sith",
  "Independiente"
] as const;

export type JediClass = typeof JEDI_CLASS[number];
export type ShipClass = typeof SHIP_CLASS[number];
export type HolocroneClass = typeof HOLOCRONE_CLASS[number];
export type Afiliation = typeof AFILIATION[number];