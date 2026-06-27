import { HouseType, Player } from '../types';

export const getColor = (house: HouseType) => {
  switch (house) {
    case 'blue':
      return '#0a36ff';
    case 'red':
      return '#db1716';
    case 'green':
      return '#26af4e';
    case 'yellow':
      return '#f7c406';
  }
};

export const getPlayerName = (player: Player) => {
  return {
    [Player.PLAYER_ONE]: 'Player One',
    [Player.PLAYER_TWO]: 'Player Two',
  }[player];
};
