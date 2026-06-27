import styled from 'styled-components';
import { HouseType, Player } from '../../types';
import { getColor } from '../../utils/colors';

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
`;

export const PlayerInfo = styled.div<{ $player: Player }>`
  width: 50%;
  height: 100%;

  > h6 {
    font-size: 14px;
    margin-bottom: 8px;
    text-align: ${({ $player }) =>
      $player === Player.PLAYER_ONE ? 'left' : 'right'};
  }

  > div {
    display: flex;
    justify-content: ${({ $player }) =>
      $player === Player.PLAYER_ONE ? 'flex-start' : 'flex-end'};
  }
`;

export const PlayerHouse = styled.div<{ $house: HouseType }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${({ $house }) => getColor($house)};

  &:first-child {
    margin-right: 4px;
  }
`;

export const TopBar = styled.div`
  width: 100%;
  padding: 16px;
  border: solid 1px #f2f2f2;
  display: flex;
`;

export const YourTurn = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 8px;

  p.label {
    font-size: 14px;
    color: #5a5a5a;
    font-weight: 500;
    margin-bottom: 8px;
  }

  padding.title {
    font-size: 18px;
  }
`;

export const YourTurnPlayer = styled.p<{ $houses: HouseType[] }>`
  background: ${({ $houses }) =>
    `linear-gradient(${getColor($houses[0])}, ${$houses[1]})`};
  color: #fff;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
`;

export const DiceContainer = styled.div<{ $isStale: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: fit-content;
  padding-top: 40px;
  justify-content: center;
  /* background-color: ${({ $isStale }) =>
    $isStale ? '#f4f4f4' : 'white'}; */

  > button {
    margin-left: calc(50% - 60px);
  }

  > p {
    margin-top: 20px;
    font-weight: 500;
    text-align: center;
    color: ${({ $isStale }) => ($isStale ? '#555' : 'green')};
  }
`;
