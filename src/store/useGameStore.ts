import { create } from 'zustand';
import {
  INITIAL_BOARD,
  INITIAL_HOUSE,
  INITIAL_PLAYER_STATES,
} from './data';
import {
  HouseType,
  Player,
  PlayerTileItem,
  PlayerTileItemId,
  PlayerTileState,
} from '../types';

type GameStore = {
  playerOne: HouseType[];
  playerTwo: HouseType[];
  playerTurn: Player;
  playerTurnHouses: HouseType[];
  isPlayerOneOut: boolean;
  isPlayerTwoOut: boolean;
  dice: { value: number; stale: boolean };
  board: Record<string, PlayerTileItem[]>;
  houses: Record<HouseType, PlayerTileItem[]>;
  playerTileStates: Record<
    HouseType,
    Record<PlayerTileItemId, PlayerTileState>
  >;
  setPosition: (position: number, player: PlayerTileItem) => void;
  setIsOut: (player: PlayerTileItem) => void;
  checkPlayerCanPlay: (player: PlayerTileItem) => boolean;
  setIsPlayerOneOut: () => void;
  setIsPlayerTwoOut: () => void;
  setDiceValue: (val: number) => void;
  updatePlayerTurn: () => void;
  getPlayerTurnHouses: () => HouseType[];
  getSquare: (squareId: string) => PlayerTileItem[];
  addToSquare: (
    squareId: string,
    playerTileItem: PlayerTileItem
  ) => void;
  removeFromSquare: (
    squareId: string,
    playerTileItem: PlayerTileItem
  ) => void;
  removeFromHouse: (playerTileItem: PlayerTileItem) => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  playerOne: ['red', 'blue'],
  playerTwo: ['yellow', 'green'],
  playerTurn: Player.PLAYER_ONE,
  playerTurnHouses: ['red', 'blue'],
  isPlayerOneOut: false,
  isPlayerTwoOut: false,
  dice: { value: 0, stale: true },
  board: INITIAL_BOARD as Record<string, PlayerTileItem[]>,
  houses: INITIAL_HOUSE,
  playerTileStates: INITIAL_PLAYER_STATES,
  checkPlayerCanPlay: ({ house, id }: PlayerTileItem) => {
    const player: Player = get().playerOne.includes(house)
      ? Player.PLAYER_ONE
      : Player.PLAYER_TWO;
    const isPlayerTurn = player === get().playerTurn;
    const dice = get().dice;
    const isPlayerOut = get().playerTileStates[house][id].isOut;

    return (
      isPlayerTurn && !dice.stale && (isPlayerOut || dice.value === 6)
    );
  },
  setPosition: (position: number, { house, id }: PlayerTileItem) => {
    set((state) => ({
      playerTileStates: {
        ...state.playerTileStates,
        [house]: {
          ...state.playerTileStates[house],
          [id]: {
            ...state.playerTileStates[house][id],
            position,
          },
        },
      },
    }));
  },
  setIsOut: ({ house, id }: PlayerTileItem) => {
    set((state) => ({
      playerTileStates: {
        ...state.playerTileStates,
        [house]: {
          ...state.playerTileStates[house],
          [id]: {
            ...state.playerTileStates[house][id],
            isOut: true,
          },
        },
      },
    }));
  },
  setIsPlayerOneOut: () => {
    set({ isPlayerOneOut: true });
  },
  setIsPlayerTwoOut: () => {
    set({ isPlayerTwoOut: true });
  },
  setDiceValue: (diceValue: number) => {
    set((state) => ({
      dice: { ...state.dice, value: diceValue, stale: false },
    }));
    const playerTurn = get().playerTurn;

    if (playerTurn === Player.PLAYER_ONE && diceValue !== 6) {
      const [house1, house2] = get().playerOne;
      console.log(
        get().houses[house1],
        get().houses[house2],
        'houses'
      );
      if (
        get().houses[house1].length === 4 &&
        get().houses[house2].length === 4
      ) {
        get().updatePlayerTurn();
      }
    }

    if (playerTurn === Player.PLAYER_TWO && diceValue !== 6) {
      const [house1, house2] = get().playerTwo;
      console.log(
        get().houses[house1],
        get().houses[house2],
        'houses 22'
      );
      if (
        get().houses[house1].length === 4 &&
        get().houses[house2].length === 4
      ) {
        get().updatePlayerTurn();
      }
    }

    // get().updatePlayerTurn();
  },
  updatePlayerTurn: () => {
    console.log(get().playerTurn, 'player turn');
    set((state) => ({
      playerTurn:
        state.playerTurn === Player.PLAYER_ONE
          ? Player.PLAYER_TWO
          : Player.PLAYER_ONE,

      dice: {
        ...state.dice,
        stale: true,
      },
    }));
  },
  getPlayerTurnHouses: () => {
    return get().playerTurn === Player.PLAYER_ONE
      ? get().playerOne
      : get().playerTwo;
  },
  getSquare: (squareId: string) => get().board[squareId],
  addToSquare: (squareId: string, playerTileItem: PlayerTileItem) => {
    console.log(squareId, playerTileItem, 'add to square');
    set((state) => ({
      board: {
        ...state.board,
        [squareId]: [...state.board[squareId], playerTileItem],
      },
    }));
  },
  removeFromSquare: (
    squareId: string,
    playerTileItem: PlayerTileItem
  ) => {
    console.log(squareId, playerTileItem, 'remove to square');
    set((state) => ({
      board: {
        ...state.board,
        [squareId]: state.board[squareId].filter(
          (i) => i.id !== playerTileItem.id
        ),
      },
    }));
  },
  removeFromHouse: (playerTileItem: PlayerTileItem) => {
    set((state) => ({
      houses: {
        ...state.houses,
        [playerTileItem.house]: state.houses[
          playerTileItem.house
        ].filter((i) => i.id !== playerTileItem.id),
      },
    }));
  },
}));
