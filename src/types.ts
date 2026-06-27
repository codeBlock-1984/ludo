export type HouseType = 'red' | 'yellow' | 'blue' | 'green';
export enum Player {
  PLAYER_ONE = 'PLAYER_ONE',
  PLAYER_TWO = 'PLAYER_TWO',
}
export type DisplayType = 1 | 2;
export type TilesType = [
  TileItem,
  TileItem,
  TileItem,
  TileItem,
  TileItem,
  TileItem
];

export type PlayerTileItemId = 1 | 2 | 3 | 4;

export type PlayerTileState = {
  position: number;
  isOut: boolean;
};

export class PlayerTileItem {
  readonly id: PlayerTileItemId;
  readonly house: HouseType;

  constructor(id: PlayerTileItemId, house: HouseType) {
    this.id = id;
    this.house = house;
  }
}

export class TileItem {
  readonly id: number;
  readonly house?: HouseType;
  readonly display?: DisplayType;

  constructor(id: number, house?: HouseType, display?: DisplayType) {
    this.id = id;
    this.house = house;
    this.display = display;
  }
}
