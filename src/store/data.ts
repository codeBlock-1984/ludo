import {
  HouseType,
  PlayerTileItem,
  PlayerTileItemId,
  PlayerTileState,
} from '../types';

const list = Array.from({ length: 72 }).map((_, index) => [
  index + 1,
  [],
]);

const getInitialHouseItems = (house: HouseType) =>
  Array.from({ length: 4 }).map(
    (_, index) =>
      new PlayerTileItem((index + 1) as PlayerTileItemId, house)
  );
export const INITIAL_BOARD = Object.fromEntries(list);
export const INITIAL_HOUSE: Record<HouseType, PlayerTileItem[]> = {
  blue: getInitialHouseItems('blue'),
  red: getInitialHouseItems('red'),
  yellow: getInitialHouseItems('yellow'),
  green: getInitialHouseItems('green'),
};

export const getInitialHousePlayerState = (): Record<
  PlayerTileItemId,
  PlayerTileState
> => {
  const fn = (): PlayerTileState => ({
    position: 0,
    isOut: false,
  });

  return {
    1: fn(),
    2: fn(),
    3: fn(),
    4: fn(),
  };
};

export const INITIAL_PLAYER_STATES: Record<
  HouseType,
  Record<PlayerTileItemId, PlayerTileState>
> = {
  blue: getInitialHousePlayerState(),
  red: getInitialHousePlayerState(),
  yellow: getInitialHousePlayerState(),
  green: getInitialHousePlayerState(),
};

export const RED_HOUSE_TRACK = [
  0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
  37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53,
  54, 55, 56, 57,
];

export const YELLOW_HOUSE_TRACK = [
  0, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
  48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 58,
  59, 60, 61, 62,
];

export const GREEN_HOUSE_TRACK = [
  0, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 63,
  64, 65, 66, 67,
];

export const BLUE_HOUSE_TRACK = [
  0, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 68, 69,
  70, 71, 72,
];

export const HOUSE_TRACKS: Record<HouseType, number[]> = {
  blue: BLUE_HOUSE_TRACK,
  green: GREEN_HOUSE_TRACK,
  yellow: YELLOW_HOUSE_TRACK,
  red: RED_HOUSE_TRACK,
};

console.log(
  RED_HOUSE_TRACK.length,
  YELLOW_HOUSE_TRACK.length,
  GREEN_HOUSE_TRACK.length,
  BLUE_HOUSE_TRACK.length,
  'length'
);
